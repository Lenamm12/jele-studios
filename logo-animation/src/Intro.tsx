import { Audio } from "@remotion/media";
import { AbsoluteFill, CanvasImage, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Pudding } from "./Pudding";
export type IntroProps = {
    readonly background: string;
    readonly transparent: boolean;
    readonly short: boolean;
    readonly sound: boolean;
    readonly layout?: "stacked" | "right-two-lines" | "right-one-line";
};
const Wordmark = ({ file, top, width, delay, strength, left = (1920 - width) / 2 }: {
    readonly file: string;
    readonly top: number;
    readonly width: number;
    readonly delay: number;
    readonly strength: number;
    readonly left?: number;
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const elapsed = Math.max(0, frame / fps - delay);
    const bounce = elapsed > 0.9 ? 0 : Math.sin(elapsed * 19) * Math.exp(-elapsed * 6);
    return <CanvasImage src={staticFile(file)} style={{ position: "absolute", top, left, width, opacity: interpolate(frame / fps, [delay, delay + 0.16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), translate: `0 ${-bounce * strength}px`, scale: `${1 + bounce * 0.025} ${1 - bounce * 0.07}`, transformOrigin: "50% 100%" }}/>;
};
export const Intro = ({ background, transparent, short, sound, layout = "stacked" }: IntroProps) => {
    const { fps } = useVideoConfig();
    return <AbsoluteFill style={{ backgroundColor: transparent ? "transparent" : background }}>
    {layout === "stacked" && <>
      <Pudding short={short}/>
      <Wordmark file="jele.png" top={604} width={420} delay={short ? 0 : 0.78} strength={15}/>
      <Wordmark file="studios.png" top={781} width={420} delay={short ? 0 : 0.94} strength={7}/>
    </>}
    {layout === "right-two-lines" && <>
      <Pudding short={short} centerX={640} baselineY={712}/>
      <Wordmark file="jele.png" left={1000} top={370} width={530} delay={short ? 0 : 0.78} strength={15}/>
      <Wordmark file="studios.png" left={1000} top={591} width={530} delay={short ? 0 : 0.94} strength={7}/>
    </>}
    {layout === "right-one-line" && <>
      <Pudding short={short} centerX={390} baselineY={678} size={0.8}/>
      <Wordmark file="wordmark-single-line.png" left={690} top={471} width={1040} delay={short ? 0 : 0.78} strength={10}/>
    </>}
    {sound && <Sequence from={short ? 0 : Math.round(0.5 * fps)} premountFor={fps}><Audio src={staticFile("plop.wav")} volume={0.55}/></Sequence>}
  </AbsoluteFill>;
};
