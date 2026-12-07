import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cancelRender, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
type Props = {
    readonly short: boolean;
    readonly centerX?: number;
    readonly baselineY?: number;
    readonly size?: number;
};
export const Pudding = ({ short, centerX = 960, baselineY = 560, size = 1 }: Props) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const canvas = useRef<HTMLCanvasElement>(null);
    const [image, setImage] = useState<HTMLImageElement | null>(null);
    const [handle] = useState(() => delayRender("Load pudding artwork"));
    useEffect(() => {
        const asset = new Image();
        asset.onload = () => { setImage(asset); continueRender(handle); };
        asset.onerror = () => cancelRender(new Error("Could not load pudding artwork"));
        asset.src = staticFile("pudding.png");
    }, [handle]);
    useLayoutEffect(() => {
        if (!image || !canvas.current)
            return;
        const context = canvas.current.getContext("2d");
        if (!context)
            throw new Error("Canvas 2D is unavailable");
        const t = frame / fps;
        const impact = short ? 0 : 0.5;
        const elapsed = Math.max(0, t - impact);
        const fallProgress = short ? 1 : Math.min(1, t / impact);
        const fall = short ? 0 : -850 * (1 - fallProgress * fallProgress);
        const decay = Math.exp(-4.6 * elapsed);
        // A brief compression leads into a damped rebound; the final frame is exact.
        const settled = elapsed > 1.35;
        const squash = settled ? 0 : 0.25 * decay * Math.sin(elapsed * 20);
        const wobble = settled ? 0 : Math.sin(elapsed * 18) * decay;
        const stretch = !short && t < impact ? 0.1 * Math.sin(Math.PI * fallProgress) : 0;
        const height = 345 * (1 - squash + stretch);
        context.clearRect(0, 0, 900, 1100);
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
        // One-pixel source strips create a continuous bend with a stable lower edge.
        for (let row = 0; row < image.height; row++) {
            const upperWeight = 1 - row / image.height;
            const width = 503 * (1 + squash * (0.25 + 0.75 * upperWeight)) / (1 + stretch);
            const shift = wobble * 43 * upperWeight * upperWeight;
            const y = 920 + fall - height + row / image.height * height;
            context.drawImage(image, 0, row, image.width, 1, 450 - width / 2 + shift, y, width, height / image.height + 0.65);
        }
    }, [image, frame, fps, short]);
    return <canvas ref={canvas} width={900} height={1100} style={{ position: "absolute", width: 900 * size, height: 1100 * size, left: centerX - 450 * size, top: baselineY - 920 * size }}/>;
};
