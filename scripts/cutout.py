"""Remove the black background from the logo images (one-off asset prep)."""
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageChops

def cutout(src, dst, thresh=28, max_w=None):
    im = Image.open(src).convert("RGB")
    if max_w and im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    w, h = im.size
    # mask of near-black pixels
    mx = ImageChops.lighter(ImageChops.lighter(*im.split()[:2]), im.split()[2])
    dark = mx.point(lambda v: 255 if v < thresh else 0)
    # flood fill from the border: only background connected to the edges becomes transparent
    bg = dark.copy()
    for x, y in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)] + [(x, 0) for x in range(0, w, 20)] + [(x, h - 1) for x in range(0, w, 20)] + [(0, y) for y in range(0, h, 20)] + [(w - 1, y) for y in range(0, h, 20)]:
        if bg.getpixel((x, y)) == 255:
            ImageDraw.floodfill(bg, (x, y), 128)
    bg = bg.point(lambda v: 255 if v == 128 else 0)
    alpha = ImageChops.invert(bg.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.2)))
    out = im.convert("RGBA")
    out.putalpha(alpha)
    out = out.crop(out.getbbox())
    out.save(dst, optimize=True)
    print(dst, out.size)

cutout(sys.argv[1], sys.argv[2], max_w=1600)
cutout(sys.argv[3], sys.argv[4], max_w=600)
