import { Audio, Video } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";

// «Ажырасу. 2-бөлім» с хуком: рука над заявлением, по бумаге ползёт тень шайтана (без титров),
// затем белая вспышка и весь смонтированный ролик (public/ajyrasu/main.mp4).

export const AJ_FPS = 24;
const f = (t: number) => Math.round(t * AJ_FPS);
const HOOK = 2.0; // 9,45–10,95 с смонтированного ролика: он вот-вот подпишет, по бумаге ползёт тень шайтана и красный глаз; ×0,75
const MAIN = 28.5;
export const AJ_DURATION = f(HOOK + MAIN);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Flash: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 3, 9], [0, 1, 0], clamp);
  return <AbsoluteFill style={{ backgroundColor: "#fff", opacity: o }} />;
};

export const AjyrasuHook: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Sequence name="Hook" durationInFrames={f(HOOK)}>
      <Video src={staticFile("ajyrasu/main.mp4")} trimBefore={f(9.45)} playbackRate={0.75} muted />
      <Audio src={staticFile("sfx/heartbeat.wav")} volume={0.7} />
      <Sequence from={f(1.15)}>
        <Audio src={staticFile("ru/sfx_impact.wav")} volume={0.6} />
      </Sequence>
    </Sequence>
    <Sequence name="Main" from={f(HOOK)}>
      <Video src={staticFile("ajyrasu/main.mp4")} />
    </Sequence>
    <Sequence name="Flash" from={f(HOOK) - 4} durationInFrames={10}>
      <Flash />
    </Sequence>
  </AbsoluteFill>
);
