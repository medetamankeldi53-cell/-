import sys, glob, os, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont
fr_dir, out_dir, t0, fps = sys.argv[1], sys.argv[2], float(sys.argv[3]), 24.0
W, H = 1414, 1000
Q = np.array([[603,193],[1070,225],[1102,538],[440,488]], float)   # верхний лист в кадре
P = np.array([[0,0],[W,0],[W,H],[0,H]], float)
def homog(src, dst):
    A=[]; b=[]
    for (x,y),(u,v) in zip(src,dst):
        A.append([x,y,1,0,0,0,-u*x,-u*y]); b.append(u)
        A.append([0,0,0,x,y,1,-v*x,-v*y]); b.append(v)
    h=np.linalg.solve(np.array(A),np.array(b)); return np.append(h,1).reshape(3,3)
Hi = homog(Q, P)                     # кадр -> бумага (для PIL.transform)
coeffs = (Hi / Hi[2,2]).flatten()[:8]
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
FR = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
FI = "/usr/share/fonts/truetype/freefont/FreeSerifItalic.ttf"
# напечатанное: заголовок, «Қолы:» с подписью
base = Image.new("L", (W, H), 0); d = ImageDraw.Draw(base)
f1 = ImageFont.truetype(FB, 76); f2 = ImageFont.truetype(FR, 44); fs = ImageFont.truetype(FI, 70)
for i, line in enumerate(["АЖЫРАСУ ТУРАЛЫ", "ӨТІНІШ"]):
    w = d.textlength(line, font=f1); d.text(((W-w)/2, 50 + i*95), line, font=f1, fill=255)
d.text((840, 850), "Қолы:", font=f2, fill=230)
d.line([(970, 900), (1330, 900)], fill=200, width=3)
# подпись-росчерк
pts = [(990+i*4, 885 - 26*math.sin(i/5.0) - (8 if i%17<3 else 0)) for i in range(80)]
d.line(pts, fill=235, width=5, joint="curve")
# «Келісемін» — пишется вслед за пером вдоль его линии (наклон −7°)
hw = Image.new("L", (900, 220), 0); dh = ImageDraw.Draw(hw)
dh.text((10, 30), "Келісемін", font=ImageFont.truetype(FI, 120), fill=255)
ang = -3.0
hw = hw.rotate(-ang, expand=True, resample=Image.BICUBIC)
HX, HY = 720, 470   # видимая часть листа, справа от руки
# кончик пера (x на бумаге) по времени исходника
tt = [8.0, 8.05, 9.0, 10.0, 10.6, 11.0]; tx = [140, 158, 259, 473, 592, 640]
INK = np.array([22, 24, 40], float)
files = sorted(glob.glob(os.path.join(fr_dir, "*.png")))
for k, fp in enumerate(files):
    t = t0 + k / fps
    im = np.asarray(Image.open(fp).convert("RGB")).astype(float)
    lay = base.copy()
    x_tip = np.interp(t, tt, tx)
    hwc = hw.copy(); a = np.asarray(hwc).copy(); 
    lay.paste(Image.fromarray(a), (HX, HY), Image.fromarray(a))
    warped = np.asarray(lay.transform((im.shape[1], im.shape[0]), Image.PERSPECTIVE, coeffs, Image.BICUBIC)).astype(float) / 255
    # где видна бумага: светлая и малонасыщенная (рука и ручка — нет)
    R = im[..., 0]; B = im[..., 2]; V = im.max(2)
    warm = (R - B) / (R + 1)
    lit = np.clip((0.43 - warm) / 0.05, 0, 1) * np.clip((V - 85) / 20, 0, 1)      # освещённая бумага
    shade = np.clip((0.16 - warm) / 0.05, 0, 1) * np.clip((V - 22) / 10, 0, 1)    # бумага в тени
    paper = np.maximum(lit, shade)
    a = (warped * paper * 0.92)[..., None]
    # чернила ложатся «под свет»: тёмный тон, умноженный на освещённость бумаги
    out = im * (1 - a) + (INK * (im / 255) * 1.2) * a
    Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(os.path.join(out_dir, os.path.basename(fp)))
print("done", len(files))
