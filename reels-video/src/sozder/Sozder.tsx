import { Audio, Video } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../fonts";
import { SERIF } from "../witness/parts";

// «Аудармасы жоқ 5 қазақ сөзі» — ролик без генераций: ожившие фоны, маски хребтов,
// домбыра и звуки взяты из «Қазақтың рулары» (public/ru/*). 1080×1920, 30 fps.

export const SOZ_FPS = 30;
const f = (t: number) => Math.round(t * SOZ_FPS);
const GOLD = "#f2c46d";
const INK = "#0b1220";
const SHADE =
  "linear-gradient(180deg, rgba(8,14,30,0.6) 0%, rgba(8,14,30,0.25) 45%, rgba(8,14,30,0.2) 62%, rgba(8,14,30,0.7) 100%)";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);

type Word = {
  word: string;
  bg: "uly" | "orta" | "kishi" | "yurt";
  y: number; // верх надписи (за хребтом, если есть маска)
  meaning: string; // *слово* — золотом
  confetti?: boolean;
};
const WORDS: Word[] = [
  { word: "СҮЙІНШІ", bg: "uly", y: 830, meaning: "Қуанышты *хабар* әкелген адамға берілетін *сыйлық*" },
  { word: "КӨРІМДІК", bg: "yurt", y: 760, meaning: "Жаңа туған *нәрестені* немесе *келінді* алғаш көргенде берілетін сыйлық" },
  { word: "БАЙҒАЗЫ", bg: "orta", y: 1040, meaning: "Жаңа *киім* не *зат* алған адамға құттықтап берілетін сыйлық" },
  { word: "ЕРУЛІК", bg: "kishi", y: 985, meaning: "Жаңа көшіп келген *көршіні* шақырып, *дастарқан* жаю" },
  { word: "ШАШУ", bg: "uly", y: 830, meaning: "Той-қуанышта *бақ* тілеп, тәттілерді *шашу*", confetti: true },
];
// Сцены выровнены по дикторскому файлу public/sozder/vo.mp3 (паузы silencedetect):
// хук 0–2,6 · Сүйінші 3,1 · Көрімдік 7,5 · Байғазы 13,5 · Ерулік 18,7 · Шашу 23,2 · финал 27,2–30,1
const HOOK = 3.0;
const BOUNDS = [3.0, 7.3, 13.2, 18.4, 23.0, 26.95]; // начало каждого слова и финала
export const SOZ_DURATION = f(30.1 + 1.6);

// фон: оживлённая иллюстрация + затемнение
const Backdrop: React.FC<{ bg: string }> = ({ bg }) => (
  <AbsoluteFill>
    <Video src={staticFile(`ru/loop_${bg}.mp4`)} loop muted objectFit="cover" style={{ width: "100%", height: "100%" }} />
    <AbsoluteFill style={{ background: SHADE }} />
  </AbsoluteFill>
);
// передний план (горы/степь/скалы), закрывающий надпись
const Foreground: React.FC<{ bg: string }> = ({ bg }) => (
  <AbsoluteFill
    style={{
      WebkitMaskImage: `url(${staticFile(`ru/matte_${bg}.png`)})`,
      maskImage: `url(${staticFile(`ru/matte_${bg}.png`)})`,
      WebkitMaskSize: "100% 100%",
      maskSize: "100% 100%",
    }}
  >
    <Backdrop bg={bg} />
  </AbsoluteFill>
);

const Fade: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const o = Math.min(
    interpolate(frame, [0, 8], [0, 1], clamp),
    interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], clamp),
  );
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

// текст с *акцентами*
const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(" ").map((w, i) => {
      const m = /^\*(.+)\*([,.!?…]*)$/.exec(w);
      return (
        <span key={i} style={{ color: m ? GOLD : undefined }}>
          {m ? m[1] + m[2] : w}{" "}
        </span>
      );
    })}
  </>
);

// Сцена одного слова
const WordScene: React.FC<{ w: Word; n: number }> = ({ w, n }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = interpolate(frame, [4, 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const glow = 0.6 + 0.4 * Math.sin(frame / 9);
  const hasMatte = w.bg !== "yurt";
  const tr = (d: number) => spring({ frame: frame - d, fps, config: { damping: 11, stiffness: 200 } });
  const card = interpolate(frame, [f(1.1), f(1.5)], [0, 1], { ...clamp, easing: ease });
  const qShake = (k: number) => Math.sin(frame / 2.2 + k) * 4 * Math.max(0, 1 - (frame - f(0.6)) / 20);
  return (
    <Fade>
      <Backdrop bg={w.bg} />
      {/* огромное слово: поднимается из-за гор / из-за горизонта */}
      <div
        style={{
          position: "absolute",
          top: w.y + (1 - rise) * (hasMatte ? 280 : 120),
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: SERIF,
          fontWeight: 700,
          fontSize: w.word.length > 7 ? 168 : 196,
          letterSpacing: 4,
          lineHeight: 1,
          color: GOLD,
          opacity: hasMatte ? 1 : rise,
          textShadow: `0 0 ${40 * glow}px ${GOLD}aa, 0 10px 40px rgba(0,0,0,0.5)`,
        }}
      >
        {w.word}
      </div>
      {hasMatte && <Foreground bg={w.bg} />}
      {w.confetti && <Confetti />}
      {/* номер */}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "Montserrat",
          fontWeight: 900,
          fontSize: 46,
          letterSpacing: 8,
          color: "rgba(255,255,255,0.85)",
          opacity: tr(0),
        }}
      >
        {n} / {WORDS.length}
      </div>
      {/* «аудармасы жоқ» */}
      <div
        style={{
          position: "absolute",
          top: w.y - 150,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 24,
        }}
      >
        {["EN", "RU"].map((l, k) => (
          <div
            key={l}
            style={{
              transform: `scale(${tr(f(0.6) + k * 4)}) translateX(${qShake(k)}px)`,
              background: "rgba(10,15,30,0.7)",
              border: "3px solid rgba(255,255,255,0.4)",
              borderRadius: 40,
              padding: "8px 26px",
              fontFamily: "Montserrat",
              fontWeight: 800,
              fontSize: 40,
              color: "#fff",
            }}
          >
            {l}: <span style={{ color: "#ff7a6b" }}>?</span>
          </div>
        ))}
      </div>
      {/* мағынасы */}
      <div
        style={{
          position: "absolute",
          bottom: 250,
          left: 70,
          right: 70,
          padding: "34px 40px",
          borderRadius: 32,
          background: "rgba(10,15,30,0.72)",
          border: `3px solid ${GOLD}88`,
          fontFamily: "Montserrat",
          fontWeight: 800,
          fontSize: 52,
          lineHeight: 1.25,
          color: "#fff",
          textAlign: "center",
          opacity: card,
          transform: `translateY(${(1 - card) * 60}px)`,
          boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
        }}
      >
        <Rich text={w.meaning} />
      </div>
      <Audio src={staticFile("ru/sfx_shimmer.wav")} volume={0.35} />
      <Sequence from={f(0.6)} durationInFrames={20}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.35} />
      </Sequence>
      <Sequence from={f(1.1)} durationInFrames={30}>
        <Audio src={staticFile("ru/sfx_chip.wav")} volume={0.5} />
      </Sequence>
    </Fade>
  );
};

// шашу: падающие конфеты и монеты
const Confetti: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      {Array.from({ length: 70 }, (_, i) => {
        const delay = random(`d${i}`) * 50 + 20;
        const t = frame - delay;
        if (t < 0) return null;
        const x = random(`x${i}`) * 1080 + Math.sin(t / 10 + i) * 30;
        const y = -60 + t * (9 + random(`v${i}`) * 7);
        const rot = t * (6 + random(`r${i}`) * 10);
        const kind = i % 3;
        const col = ["#f2c46d", "#ff7a6b", "#7fd3ff", "#ffffff"][i % 4];
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
            {kind === 0 ? (
              <ellipse rx={18} ry={18 * Math.abs(Math.cos(t / 6))} fill={GOLD} stroke="#b88a2e" strokeWidth={3} />
            ) : kind === 1 ? (
              <rect x={-16} y={-9} width={32} height={18} rx={6} fill={col} />
            ) : (
              <path d="M-14,0 L0,-10 L14,0 L0,10 Z" fill={col} />
            )}
          </g>
        );
      })}
    </svg>
  );
};

const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const line = (d: number) => interpolate(frame, [d, d + 10], [0, 1], { ...clamp, easing: ease });
  const st: React.CSSProperties = {
    position: "absolute",
    left: 40,
    right: 40,
    textAlign: "center",
    fontFamily: SERIF,
    fontWeight: 700,
    color: "#fff",
    textShadow: "0 6px 30px rgba(0,0,0,0.6)",
  };
  return (
    <Fade>
      <Backdrop bg="yurt" />
      <div style={{ ...st, top: 360, fontSize: 104, opacity: line(0), transform: `translateY(${(1 - line(0)) * 40}px)` }}>
        Бұл <span style={{ color: GOLD }}>5 сөзді</span>
      </div>
      <div style={{ ...st, top: 490, fontSize: 104, opacity: line(8), transform: `translateY(${(1 - line(8)) * 40}px)` }}>
        ешбір тілге
      </div>
      <div style={{ ...st, top: 620, fontSize: 112, color: GOLD, opacity: line(16), transform: `translateY(${(1 - line(16)) * 40}px)` }}>
        аудара алмайсың
      </div>
      <div style={{ position: "absolute", top: 860, left: 60, right: 60, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 18 }}>
        {WORDS.map((w, i) => {
          const s = spring({ frame: frame - 34 - i * 5, fps, config: { damping: 12, stiffness: 200 } });
          return (
            <div
              key={w.word}
              style={{
                transform: `scale(${s})`,
                background: "rgba(10,15,30,0.7)",
                border: `3px solid ${GOLD}`,
                borderRadius: 40,
                padding: "10px 24px",
                fontFamily: "Montserrat",
                fontWeight: 900,
                fontSize: 38,
                color: GOLD,
                filter: "blur(5px)",
              }}
            >
              {w.word}
            </div>
          );
        })}
      </div>
      <Audio src={staticFile("ru/sfx_impact.wav")} volume={0.5} />
    </Fade>
  );
};

const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const p = (d: number) => interpolate(frame, [d, d + 12], [0, 1], { ...clamp, easing: ease });
  const st: React.CSSProperties = {
    position: "absolute",
    left: 50,
    right: 50,
    textAlign: "center",
    textShadow: "0 6px 30px rgba(0,0,0,0.6)",
  };
  return (
    <Fade>
      <Backdrop bg="yurt" />
      <div style={{ ...st, top: 480, fontFamily: SERIF, fontWeight: 700, fontSize: 96, color: "#fff", opacity: p(0) }}>
        Тағы қандай
        <br />
        <span style={{ color: GOLD }}>сөзді білесің?</span>
      </div>
      <div style={{ ...st, top: 780, fontFamily: "Montserrat", fontWeight: 800, fontSize: 52, color: "#fff", opacity: p(14) }}>
        Комментке жаз 👇
      </div>
      <div style={{ ...st, top: 870, fontFamily: "Montserrat", fontWeight: 700, fontSize: 42, color: "rgba(255,255,255,0.85)", opacity: p(24) }}>
        Сақтап қой 🔖 — балаңа айтып бер
      </div>
      <Audio src={staticFile("ru/sfx_shimmer.wav")} volume={0.35} />
    </Fade>
  );
};

export const Sozder: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: INK }}>
    <Sequence name="Hook" durationInFrames={f(HOOK)}>
      <Hook />
    </Sequence>
    {WORDS.map((w, i) => (
      <Sequence key={w.word} name={w.word} from={f(BOUNDS[i])} durationInFrames={f(BOUNDS[i + 1] - BOUNDS[i])}>
        <WordScene w={w} n={i + 1} />
      </Sequence>
    ))}
    <Sequence name="Outro" from={f(BOUNDS[5])}>
      <Outro />
    </Sequence>
    {/* домбыра из «Қазақтың рулары» */}
    <Audio
      src={staticFile("ru/music.mp3")}
      volume={(fr) => interpolate(fr, [0, 15, SOZ_DURATION - 40, SOZ_DURATION], [0, 0.22, 0.22, 0], clamp)}
    />
    {/* диктор Alex Bell — один файл на весь ролик */}
    <Audio src={staticFile("sozder/vo.mp3")} />
  </AbsoluteFill>
);
