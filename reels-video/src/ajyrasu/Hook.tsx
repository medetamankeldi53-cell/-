import { Audio, Video } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";

// «Ажырасу. 2-бөлім» с сильным хуком: 2,1 с самого драматичного кадра (ангел светится,
// демон с красными глазами) + титр в стиле обложек автора (узкий жирный кремовый Oswald),
// затем белая вспышка и весь смонтированный ролик (public/ajyrasu/main.mp4).
loadFont({ family: "Oswald", url: staticFile("fonts/Oswald-VF.ttf"), weight: "200 700" });

export const AJ_FPS = 24;
const f = (t: number) => Math.round(t * AJ_FPS);
const CREAM = "#f3e6c4";
const HOOK = 2.1;
const MAIN = 28.5;
export const AJ_DURATION = f(HOOK + MAIN);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const HookTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 13, stiffness: 240 } });
  const sub = interpolate(frame, [f(0.6), f(0.9)], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 45%)" }} />
      <div
        style={{
          position: "absolute",
          top: 28,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "Oswald",
          fontWeight: 700,
          fontSize: 150,
          lineHeight: 1,
          color: CREAM,
          letterSpacing: 2,
          transform: `scale(${1 + (1 - s) * 0.15})`, // титр виден с первого кадра
          textShadow: "0 6px 30px rgba(0,0,0,0.75)",
        }}
      >
        ҚОЛ ҚОЙМА.
      </div>
      <div
        style={{
          position: "absolute",
          top: 196,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "Oswald",
          fontWeight: 400,
          fontSize: 50,
          color: CREAM,
          opacity: sub,
          transform: `translateY(${(1 - sub) * 12}px)`,
          textShadow: "0 4px 20px rgba(0,0,0,0.85)",
        }}
      >
        Артыңда кім тұрғанын білмейсің.
      </div>
    </AbsoluteFill>
  );
};

const Flash: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 3, 9], [0, 1, 0], clamp);
  return <AbsoluteFill style={{ backgroundColor: "#fff", opacity: o }} />;
};

export const AjyrasuHook: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Sequence name="Hook" durationInFrames={f(HOOK)}>
      <Video src={staticFile("ajyrasu/src.mp4")} trimBefore={f(14.95)} volume={0.9} />
      <HookTitle />
      <Audio src={staticFile("sfx/boom.wav")} volume={0.7} />
      <Audio src={staticFile("ru/sfx_impact.wav")} volume={0.45} />
    </Sequence>
    <Sequence name="Main" from={f(HOOK)}>
      <Video src={staticFile("ajyrasu/main.mp4")} />
    </Sequence>
    <Sequence name="Flash" from={f(HOOK) - 4} durationInFrames={10}>
      <Flash />
    </Sequence>
  </AbsoluteFill>
);
