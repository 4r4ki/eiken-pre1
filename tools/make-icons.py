# アイコン画像を作るスクリプト: python3 tools/make-icons.py
from PIL import Image, ImageDraw, ImageFont
import os
FONT = '/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf'
here = os.path.join(os.path.dirname(__file__), '..', 'icons')
for size in (180, 192, 512):
    s = 4
    W = size * s
    img = Image.new('RGB', (W, W), '#2563c9')
    d = ImageDraw.Draw(img)
    d.ellipse((W*0.62, -W*0.18, W*1.18, W*0.38), fill='#3b7be0')
    f1 = ImageFont.truetype(FONT, int(W*0.42))
    f2 = ImageFont.truetype(FONT, int(W*0.13))
    d.text((W/2, W*0.46), '準1', font=f1, fill='white', anchor='mm', stroke_width=int(W*0.008), stroke_fill='white')
    d.text((W/2, W*0.80), 'QUEST', font=f2, fill='#ffd75e', anchor='mm', stroke_width=int(W*0.004), stroke_fill='#ffd75e')
    img.resize((size, size), Image.LANCZOS).save(os.path.join(here, f'icon-{size}.png'))
