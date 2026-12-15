import { Audio, Video } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";

// «Ставка»: хук без титров — палец над кнопкой «СТАВКА ЖАСАУ» (350 000 ₸),
// 18,85–20,4 с исходника в замедлении ×0,8, сердцебиение; белая вспышка → весь ролик.
export const ST_FPS = 25;
const f = (t: number) => Math.round(t * ST_FPS);
const HOOK = 1.95;
const SRC_LEN = 45.2;
export const ST_DURATION = f(HOOK + SRC_LEN);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Flash: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 3, 9], [0, 1, 0], clamp);
  return <AbsoluteFill style={{ backgroundColor: "#fff", opacity: o }} />;
};

export const Stavka: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Sequence name="Hook" durationInFrames={f(HOOK)}>
      <Video src={staticFile("stavka/src.mp4")} trimBefore={f(18.85)} playbackRate={0.8} muted />
      <Audio src={staticFile("sfx/heartbeat.wav")} volume={0.8} />
      <Sequence from={f(HOOK - 0.25)}>
        <Audio src={staticFile("ru/sfx_impact.wav")} volume={0.6} />
      </Sequence>
    </Sequence>
    <Sequence name="Main" from={f(HOOK)}>
      <Video src={staticFile("stavka/src.mp4")} />
    </Sequence>
    <Sequence name="Flash" from={f(HOOK) - 4} durationInFrames={10}>
      <Flash />
    </Sequence>
  </AbsoluteFill>
);
