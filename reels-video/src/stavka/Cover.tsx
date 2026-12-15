import { loadFont } from "@remotion/fonts";
import { AbsoluteFill, Img, staticFile } from "remotion";

// Обложка «Ставка» в стиле постеров автора: узкий жирный кремовый заголовок (Oswald)
// над кинематографичным кадром (4,4 с: он в телефоне, за плечом ухмыляется шайтан).
loadFont({ family: "Oswald", url: staticFile("fonts/Oswald-VF.ttf"), weight: "200 700" });
const CREAM = "#f3e6c4";

export const StavkaCover: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = staticFile("stavka/frame.png");
  const shadow = "0 6px 30px rgba(0,0,0,0.85)";
  if (!vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#05070d" }}>
        <Img src={frame} style={{ width: 1280, height: 720 }} />
        <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(5,7,13,0.9) 0%, rgba(5,7,13,0.5) 30%, rgba(5,7,13,0) 52%)" }} />
        <div style={{ position: "absolute", left: 50, top: 150, fontFamily: "Oswald", color: CREAM, textShadow: shadow }}>
          <div style={{ fontWeight: 700, fontSize: 150, lineHeight: 0.95 }}>
            СОҢҒЫ
            <br />
            РЕТ.
          </div>
          <div style={{ fontWeight: 400, fontSize: 54, marginTop: 20 }}>Өзіңді алдама.</div>
        </div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070d" }}>
      <Img src={frame} style={{ position: "absolute", height: 1920, left: -1500, top: 0, filter: "blur(40px) brightness(0.22)" }} />
      {/* кадр: человек с телефоном и шайтан за плечом */}
      <div style={{ position: "absolute", top: 700, left: -640, width: 1960, height: 1102, overflow: "hidden" }}>
        <Img src={frame} style={{ width: 1960, height: 1102 }} />
        <AbsoluteFill
          style={{ background: "linear-gradient(180deg, #05070d 0%, rgba(5,7,13,0) 16%, rgba(5,7,13,0) 82%, #05070d 100%)" }}
        />
      </div>
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Oswald", color: CREAM, textShadow: shadow }}>
        <div style={{ fontWeight: 700, fontSize: 230, lineHeight: 0.95, letterSpacing: 2 }}>
          СОҢҒЫ
          <br />
          РЕТ.
        </div>
        <div style={{ fontWeight: 400, fontSize: 70, marginTop: 24 }}>Өзіңді алдама.</div>
      </div>
    </AbsoluteFill>
  );
};
