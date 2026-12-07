const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { bundle } = require("@remotion/bundler");
const { getCompositions, openBrowser, renderMedia } = require("@remotion/renderer");
const root = path.resolve(__dirname, "..");
const outputDirectory = path.resolve(root, "../assets/animations");
const temporaryDirectory = path.join(root, ".tmp");
fs.mkdirSync(temporaryDirectory, { recursive: true });
process.env.TEMP = temporaryDirectory;
process.env.TMP = temporaryDirectory;
const binaries = path.dirname(require.resolve("@remotion/compositor-win32-x64-msvc/package.json"));
const localBrowser = path.join(root, "node_modules/.remotion/chrome-headless-shell/win64/chrome-headless-shell-win64/chrome-headless-shell.exe");
const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE ||
    (fs.existsSync(localBrowser) ? localBrowser : undefined);
function runBinary(name, args) {
    const result = spawnSync(path.join(binaries, `${name}.exe`), args, {
        encoding: "utf8",
        windowsHide: true,
        maxBuffer: 8 * 1024 * 1024,
    });
    if (result.error)
        throw result.error;
    if (result.status !== 0)
        throw new Error(result.stderr || `${name} exited with ${result.status}`);
    return result.stdout;
}
async function main() {
    console.log("Bundling current compositions...");
    const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts"), outDir: path.join(temporaryDirectory, "export-bundle") });
    const browser = await openBrowser("chrome", { browserExecutable });
    try {
        const compositions = await getCompositions({ serveUrl, puppeteerInstance: browser });
        const jobs = compositions.map((composition) => {
            const alpha = composition.id.endsWith("Transparent");
            const filename = composition.id.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase() + (alpha ? ".mov" : ".mp4");
            return { composition, alpha, filename, outputLocation: path.join(outputDirectory, filename) };
        });
        for (const job of jobs) {
            if (fs.existsSync(job.outputLocation) && !process.argv.includes("--resume"))
                throw new Error(`Output already exists: ${job.outputLocation}`);
        }
        fs.mkdirSync(outputDirectory, { recursive: true });
        const manifest = [];
        for (const [index, job] of jobs.entries()) {
            let previousQuarter = -1;
            console.log(`[${index + 1}/${jobs.length}] ${job.filename}`);
            if (!fs.existsSync(job.outputLocation))
                await renderMedia({
                    serveUrl,
                    composition: job.composition,
                    outputLocation: job.outputLocation,
                    puppeteerInstance: browser,
                    overwrite: false,
                    concurrency: 4,
                    imageFormat: "png",
                    ...(job.alpha
                        ? { codec: "prores", proResProfile: "4444", pixelFormat: "yuva444p10le", audioCodec: "pcm-16" }
                        : { codec: "h264", crf: 16, pixelFormat: "yuv420p", audioCodec: "aac" }),
                    onProgress: ({ progress }) => {
                        const quarter = Math.floor(progress * 4);
                        if (quarter > previousQuarter) {
                            previousQuarter = quarter;
                            console.log(`  ${Math.min(100, quarter * 25)}%`);
                        }
                    },
                });
            const metadata = JSON.parse(runBinary("ffprobe", ["-v", "error", "-count_frames", "-show_streams", "-show_format", "-of", "json", job.outputLocation]));
            const video = metadata.streams.find((stream) => stream.codec_type === "video");
            if (video.width !== 1920 || video.height !== 1080 || video.r_frame_rate !== "60/1" || Number(video.nb_frames) !== job.composition.durationInFrames || Number(video.nb_read_frames) !== job.composition.durationInFrames) {
                throw new Error(`Unexpected video metadata: ${job.filename}`);
            }
            if (job.alpha && !video.pix_fmt.startsWith("yuva"))
                throw new Error(`Missing alpha channel: ${job.filename}`);
            const hasAudio = metadata.streams.some((stream) => stream.codec_type === "audio");
            if (hasAudio !== job.composition.props.sound)
                throw new Error(`Unexpected audio track: ${job.filename}`);
            manifest.push({ file: job.filename, composition: job.composition.id, transparent: job.alpha, frames: Number(video.nb_frames), fps: 60, width: video.width, height: video.height, codec: video.codec_name, pixelFormat: video.pix_fmt, audio: hasAudio, bytes: fs.statSync(job.outputLocation).size, verified: true });
            fs.writeFileSync(path.join(outputDirectory, "export-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
            console.log(`  Verified: ${job.filename}`);
        }
        console.log(`Finished: ${manifest.length} verified exports in ${outputDirectory}`);
    }
    finally {
        await browser.close({ silent: true });
    }
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
