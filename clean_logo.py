from pathlib import Path
from PIL import Image

source = Path('stock videos/Company logo.png')
target = Path('stock videos/Company logo clean.webp')
image = Image.open(source).convert('RGBA')
pixels = []
for r, g, b, a in image.getdata():
    if max(r, g, b) < 28 and a < 245:
        pixels.append((r, g, b, 0))
    else:
        pixels.append((r, g, b, a))
image.putdata(pixels)
image.save(target, 'WEBP', quality=94, method=6)
print(target)
