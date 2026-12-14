import { AbsoluteFill, Img, staticFile } from "remotion";
import "../fonts";
import { SERIF } from "../witness/parts";

// Обложка «Ажырасу. 2-бөлім»: кадр 16,4 с (ангелы против демона над парой).
// vertical — 1080×1920 для Reels, иначе 1280×720 для YouTube.
const GOLD = "#f2c46d";
const RED = "#e0413a";

export const AjyrasuCover: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = staticFile("ajyrasu/frame.png");
  const title: React.CSSProperties = {
    fontFamily: SERIF,
    fontWeight: 700,
    color: "#fff",
    letterSpacing: 6,
    lineHeight: 1,
    textShadow: "0 0 30px rgba(0,0,0,0.9), 0 6px 30px rgba(0,0,0,0.8)",
  };
  const chip: React.CSSProperties = {
    display: "inline-block",
    background: RED,
    color: "#fff",
    fontFamily: "Montserrat",
    fontWeight: 900,
    letterSpacing: 4,
    borderRadius: 12,
    boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
  };
  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#05070d" }}>
        {/* размытый фон из того же кадра */}
        <Img
          src={frame}
          style={{ position: "absolute", height: 1920, left: -700, top: 0, filter: "blur(40px) brightness(0.45)", objectFit: "cover" }}
        />
        {/* кадр крупно: ангелы и демон */}
        <div style={{ position: "absolute", top: 560, left: -230, width: 1540, height: 866, overflow: "hidden" }}>
          <Img src={frame} style={{ width: 1540, height: 866 }} />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, #05070d 0%, rgba(5,7,13,0) 18%, rgba(5,7,13,0) 80%, #05070d 100%)",
            }}
          />
        </div>
        <div style={{ position: "absolute", top: 210, left: 0, right: 0, textAlign: "center" }}>
          <div style={{ ...title, fontSize: 190 }}>АЖЫРАСУ</div>
          <div style={{ marginTop: 28 }}>
            <span style={{ ...chip, fontSize: 52, padding: "10px 34px" }}>2-БӨЛІМ</span>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            top: 1500,
            left: 70,
            right: 70,
            textAlign: "center",
            fontFamily: "Montserrat",
            fontWeight: 800,
            fontSize: 62,
            lineHeight: 1.2,
            color: "#fff",
            textShadow: "0 4px 20px rgba(0,0,0,0.9)",
          }}
        >
          Қол қоймас бұрын…
          <br />
          <span style={{ color: GOLD }}>артыңда кім тұр?</span>
        </div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070d" }}>
      <Img src={frame} style={{ width: 1280, height: 720 }} />
      <AbsoluteFill
        style={{ background: "linear-gradient(90deg, rgba(5,7,13,0.85) 0%, rgba(5,7,13,0.35) 38%, rgba(5,7,13,0) 60%)" }}
      />
      <div style={{ position: "absolute", left: 60, top: 70 }}>
        <div style={{ ...title, fontSize: 120 }}>АЖЫРАСУ</div>
        <div style={{ marginTop: 18 }}>
          <span style={{ ...chip, fontSize: 38, padding: "8px 26px" }}>2-БӨЛІМ</span>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 60,
          bottom: 70,
          fontFamily: "Montserrat",
          fontWeight: 800,
          fontSize: 44,
          lineHeight: 1.2,
          color: "#fff",
          textShadow: "0 4px 20px rgba(0,0,0,0.9)",
        }}
      >
        Қол қоймас бұрын…
        <br />
        <span style={{ color: GOLD }}>артыңда кім тұр?</span>
      </div>
    </AbsoluteFill>
  );
};
