#!/usr/bin/env python3
"""Share images (og:image) for city pages, the cities hub and (with --pages) every topic page, drawn on the default card's empty navy panel.

Usage: node -e 'import("./src/lib/nearby.mjs").then(m=>console.log(JSON.stringify(m.CITY_NAME)))' > /tmp/cities.json
       python3 tools/make-og.py /tmp/cities.json /path/to/fonts
Fonts: Plus Jakarta Sans 500 and 800 as TTF (pjs-500.ttf, pjs-800.ttf). Convert the @fontsource woff2 files with fontTools.
Writes src/assets/img/og/<city-key>.jpg and src/assets/img/og/cities.jpg (1200x630).
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.path.join(ROOT, "src/assets/img/og-default.jpg")
OUT = os.path.join(ROOT, "src/assets/img/og")
PANEL_X, PANEL_W = 72, 640          # text column inside the navy panel (panel is ~780px wide)
FOOT = ("Joshua Resvick, Mortgage Broker", "Xeva Mortgage LLP")
WHITE, SOFT, MARKER = (245, 246, 248), (201, 208, 219), (240, 210, 75)


def fit(draw, text, font_path, start, minimum, width):
    """Largest size (down to minimum) at which every line fits the column."""
    size = start
    while size > minimum:
        f = ImageFont.truetype(font_path, size)
        if all(draw.textlength(line, font=f) <= width for line in text):
            return f
        size -= 4
    return ImageFont.truetype(font_path, minimum)


def wrap(name, draw, font_path):
    """One line if it fits at a good size, else split on ' and ' or the last space."""
    one = fit(draw, [name], font_path, 112, 84, PANEL_W)
    if draw.textlength(name, font=one) <= PANEL_W and one.size >= 84:
        return [name], one
    if " and " in name:
        a, b = name.split(" and ", 1)
        lines = [a + " and", b]
    else:
        i = name.rfind(" ")
        lines = [name[:i], name[i + 1:]]
    return lines, fit(draw, lines, font_path, 104, 60, PANEL_W)


def draw_foot(d, foot, reg, bold):
    """Brokerage name first, bold and white (BCFSA: clear and prominent), then Joshua's name."""
    broker, brokerage = foot
    d.text((PANEL_X, 630 - 112), brokerage, font=ImageFont.truetype(bold, 36), fill=WHITE)
    d.text((PANEL_X, 630 - 64), broker, font=ImageFont.truetype(reg, 26), fill=SOFT)


def card(kicker, name, foot, fonts, out):
    img = Image.open(BASE).convert("RGB")
    d = ImageDraw.Draw(img)
    reg, bold = os.path.join(fonts, "pjs-500.ttf"), os.path.join(fonts, "pjs-800.ttf")
    k = ImageFont.truetype(reg, 34)
    lines, big = wrap(name, d, bold)
    line_h = int(big.size * 1.08)
    block = 34 + 28 + line_h * len(lines) + 34 + 40   # kicker, gap, name lines, gap, rule
    y = (630 - block - 70) // 2 + 10
    d.text((PANEL_X, y), kicker, font=k, fill=SOFT)
    y += 34 + 28
    for line in lines:
        d.text((PANEL_X, y), line, font=big, fill=WHITE)
        y += line_h
    y += 30
    d.rectangle([PANEL_X, y, PANEL_X + 96, y + 8], fill=MARKER)
    draw_foot(d, foot, reg, bold)
    img.save(out, "JPEG", quality=84, optimize=True, progressive=True)


def wrap_greedy(text, draw, font_path, width):
    """Pages mode: largest size from 92 down to 56 at which the label fits in three lines or fewer."""
    for size in range(92, 55, -4):
        f = ImageFont.truetype(font_path, size)
        lines, cur = [], ""
        for w in text.split():
            t = (cur + " " + w).strip()
            if draw.textlength(t, font=f) <= width:
                cur = t
            else:
                lines.append(cur)
                cur = w
        lines.append(cur)
        if len(lines) <= 3 and all(draw.textlength(l, font=f) <= width for l in lines):
            return lines, f
    return lines, f


def page_card(kicker, name, foot, fonts, out):
    """Same layout as card(), for topic pages: kicker, a label of up to three lines, the marker rule and the footer."""
    img = Image.open(BASE).convert("RGB")
    d = ImageDraw.Draw(img)
    reg, bold = os.path.join(fonts, "pjs-500.ttf"), os.path.join(fonts, "pjs-800.ttf")
    k = ImageFont.truetype(reg, 34)
    lines, big = wrap_greedy(name, d, bold, PANEL_W)
    line_h = int(big.size * 1.1)
    block = 34 + 28 + line_h * len(lines) + 30 + 8
    y = (630 - block - 70) // 2 + 10
    d.text((PANEL_X, y), kicker, font=k, fill=SOFT)
    y += 34 + 28
    for line in lines:
        d.text((PANEL_X, y), line, font=big, fill=WHITE)
        y += line_h
    y += 30
    d.rectangle([PANEL_X, y, PANEL_X + 96, y + 8], fill=MARKER)
    draw_foot(d, foot, reg, bold)
    img.save(out, "JPEG", quality=84, optimize=True, progressive=True)


def main():
    if sys.argv[1] == "--pages":
        # python3 tools/make-og.py --pages labels.json /path/to/fonts  (labels: [{key, kicker, name}]) -> og/<key>.jpg
        items, fonts = json.load(open(sys.argv[2])), sys.argv[3]
        for it in items:
            page_card(it["kicker"], it["name"], FOOT, fonts, os.path.join(OUT, it["key"] + ".jpg"))
        print(f"wrote {len(items)} page images to {OUT}")
        return
    cities = json.load(open(sys.argv[1]))
    fonts = sys.argv[2]
    os.makedirs(OUT, exist_ok=True)
    foot = FOOT
    for key, name in cities.items():
        card("Mortgage broker serving", name, foot, fonts, os.path.join(OUT, key + ".jpg"))
    # Hubs: the cities hub and region hubs that are not in CITY_NAME.
    extra = {"cities": "Cities and towns across BC", "vancouver-island": "Vancouver Island"}
    for key, name in extra.items():
        card("Mortgage broker serving", name, foot, fonts, os.path.join(OUT, key + ".jpg"))
    print(f"wrote {len(cities) + len(extra)} images to {OUT}")


if __name__ == "__main__":
    main()
