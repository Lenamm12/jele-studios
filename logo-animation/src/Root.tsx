import { Composition } from "remotion";
import { Intro } from "./Intro";
export const Root = () => <>
  <Composition id="JeleIntro" component={Intro} width={1920} height={1080} fps={60} durationInFrames={210} defaultProps={{ background: "#fff8f1", transparent: false, short: false, sound: true }}/>
  <Composition id="JeleIntroTransparent" component={Intro} width={1920} height={1080} fps={60} durationInFrames={210} defaultProps={{ background: "#fff8f1", transparent: true, short: false, sound: true }}/>
  <Composition id="JeleWobble" component={Intro} width={1920} height={1080} fps={60} durationInFrames={150} defaultProps={{ background: "#fff8f1", transparent: false, short: true, sound: false }}/>
  <Composition
    id="JeleWobbleTransparent"
    component={Intro}
    width={1920}
    height={1080}
    fps={60}
    durationInFrames={150}
    defaultProps={{
      background: "rgba(255, 248, 241, 0)",
      transparent: false,
      short: true,
      sound: false,
    }}
  />
  <Composition id="JeleIntroRightTwoLines" component={Intro} width={1920} height={1080} fps={60} durationInFrames={210} defaultProps={{ background: "#fff8f1", transparent: false, short: false, sound: true, layout: "right-two-lines" }}/>
  <Composition id="JeleIntroRightTwoLinesTransparent" component={Intro} width={1920} height={1080} fps={60} durationInFrames={210} defaultProps={{ background: "#fff8f1", transparent: true, short: false, sound: true, layout: "right-two-lines" }}/>
  <Composition id="JeleIntroRightOneLine" component={Intro} width={1920} height={1080} fps={60} durationInFrames={210} defaultProps={{ background: "#fff8f1", transparent: false, short: false, sound: true, layout: "right-one-line" }}/>
  <Composition id="JeleIntroRightOneLineTransparent" component={Intro} width={1920} height={1080} fps={60} durationInFrames={210} defaultProps={{ background: "#fff8f1", transparent: true, short: false, sound: true, layout: "right-one-line" }}/>
</>;
