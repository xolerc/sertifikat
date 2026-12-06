#!/usr/bin/env python3
"""Sertifikat generatori (CLI) — SVG sertifikat yaratadi.

Foydalanish:
    python3 tools/generate.py --name "Xoleric" --course "Frontend asoslari" \
        --issuer "xolerc" --out output/sertifikat.svg
"""

import argparse
import datetime
import html
import random
import string
from pathlib import Path

W, H = 1200, 850

TEXT = {
    "uz": {
        "title": "SERTIFIKAT",
        "awarded": "Ushbu sertifikat quyidagi shaxsga berildi",
        "course_intro": "Quyidagi kursni muvaffaqiyatli yakunlaganligi uchun taqdim etiladi",
        "date": "Sana",
        "signature": "Imzo",
        "issuer": "Beruvchi tashkilot",
        "serial": "Sertifikat №",
        "seal": "TASDIQLANGAN",
    },
    "en": {
        "title": "CERTIFICATE",
        "awarded": "This certificate is proudly presented to",
        "course_intro": "for successfully completing the course",
        "date": "Date",
        "signature": "Signature",
        "issuer": "Issued by",
        "serial": "Certificate ID",
        "seal": "VERIFIED",
    },
}

MONTHS = {
    "uz": ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul",
           "avgust", "sentyabr", "oktyabr", "noyabr", "dekabr"],
    "en": ["January", "February", "March", "April", "May", "June", "July",
           "August", "September", "October", "November", "December"],
}


def new_serial() -> str:
    alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    suffix = "".join(random.choice(alphabet) for _ in range(4))
    return f"XLR-{datetime.date.today().year}-{suffix}"


def format_date(value: str, lang: str) -> str:
    if value:
        d = datetime.date.fromisoformat(value)
    else:
        d = datetime.date.today()
    return f"{d.day} {MONTHS[lang][d.month - 1]} {d.year}"


def wrap(text: str, max_chars: int = 48):
    lines, current = [], ""
    for word in text.split():
        if not current:
            current = word
        elif len(current) + 1 + len(word) > max_chars:
            lines.append(current)
            current = word
        else:
            current += " " + word
    if current:
        lines.append(current)
    return lines[:4]


def text_el(x, y, content, size=20, fill="#1b2c4b", weight=400,
            anchor="middle", spacing=0, italic=False,
            family='Georgia, serif', opacity=1):
    esc = html.escape(str(content), quote=True)
    style = "italic" if italic else "normal"
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" fill="{fill}" '
            f'font-family="{family}" font-size="{size}" font-weight="{weight}" '
            f'letter-spacing="{spacing}" font-style="{style}" '
            f'opacity="{opacity}">{esc}</text>')


def build_svg(name, course, issuer, date, lang, serial) -> str:
    tr = TEXT[lang]
    name = name.strip()
    issuer = issuer.strip() or ("xolerc · ta'lim markazi" if lang == "uz" else "xolerc · training center")
    serial = serial.strip()
    lines = wrap(course)
    name_size = 44 if len(name) > 26 else 52 if len(name) > 18 else 62

    course_lines = "\n  ".join(
        text_el(600, 452 + i * 32, line, size=24, weight=700)
        for i, line in enumerate(lines)
    )

    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" xml:lang="{lang}" role="img" aria-label="{tr["title"]}">
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="#c9a227" opacity=".16"/>
    </pattern>
    <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fffdf6"/>
      <stop offset="1" stop-color="#f6f0df"/>
    </linearGradient>
  </defs>
  <rect width="{W}" height="{H}" fill="url(#paper)"/>
  <rect width="{W}" height="{H}" fill="url(#dots)"/>
  <rect x="26" y="26" width="1148" height="798" fill="none" stroke="#c9a227" stroke-width="2.5"/>
  <rect x="39" y="39" width="1122" height="772" fill="none" stroke="#1b2c4b" stroke-width="1.1" opacity=".8"/>
  <g stroke="#c9a227" stroke-width="2" fill="none" opacity=".85">
    <path d="M60 105 V60 H105"/><path d="M1140 105 V60 H1095"/>
    <path d="M60 745 V790 H105"/><path d="M1140 745 V790 H1095"/>
  </g>
  <g fill="#c9a227">
    <circle cx="78" cy="78" r="4"/><circle cx="1122" cy="78" r="4"/>
    <circle cx="78" cy="772" r="4"/><circle cx="1122" cy="772" r="4"/>
  </g>
  {text_el(600, 114, "✦", size=26, fill="#c9a227")}
  {text_el(600, 176, tr["title"], size=56, weight=700, spacing=13, fill="#16294a")}
  <path d="M330 200 H520 M680 200 H870" stroke="#c9a227" stroke-width="1.4"/>
  <path d="M600 191 l9 9 -9 9 -9 -9z" fill="#c9a227"/>
  {text_el(600, 252, tr["awarded"], size=19, fill="#6d6046", family="Arial, Helvetica, sans-serif")}
  {text_el(600, 330, name, size=name_size, weight=600, italic=True, fill="#13284a")}
  <path d="M360 352 H840" stroke="#c9a227" stroke-width="1.2" opacity=".8"/>
  {text_el(600, 410, tr["course_intro"], size=17, fill="#6d6046", family="Arial, Helvetica, sans-serif")}
  {course_lines}
  <g transform="translate(600, 628)">
    <circle r="48" fill="#fffdf6" stroke="#c9a227" stroke-width="2"/>
    <circle r="40" fill="none" stroke="#16294a" stroke-width="1" opacity=".55"/>
    {text_el(0, 2, "✦", size=24, fill="#c9a227")}
    {text_el(0, 24, "XOLERC", size=11, fill="#16294a", spacing=1.4, weight=700, family="Arial, Helvetica, sans-serif")}
  </g>
  <path d="M150 708 H440 M760 708 H1050" stroke="#1b2c4b" stroke-width="1" opacity=".65"/>
  {text_el(150, 732, tr["signature"], size=15, anchor="start", fill="#6d6046", family="Arial, Helvetica, sans-serif")}
  {text_el(1050, 732, issuer, size=19, anchor="end", weight=700, fill="#16294a")}
  {text_el(1050, 752, tr["issuer"], size=12, anchor="end", fill="#6d6046", family="Arial, Helvetica, sans-serif")}
  <path d="M70 780 H1130" stroke="#c9a227" stroke-width="1" opacity=".55"/>
  {text_el(70, 801, f'{tr["serial"]}: {serial}', size=12.5, anchor="start", fill="#6d6046", family="Arial, Helvetica, sans-serif")}
  {text_el(1130, 801, f'{tr["date"]}: {date} · github.com/xolerc', size=12.5, anchor="end", fill="#6d6046", family="Arial, Helvetica, sans-serif")}
</svg>
'''


def valid_date(value: str) -> str:
    if not value:
        return value
    try:
        datetime.date.fromisoformat(value)
    except ValueError:
        raise argparse.ArgumentTypeError("sana YYYY-MM-DD ko'rinishida bo'lishi kerak")
    return value


def main():
    p = argparse.ArgumentParser(description="SVG sertifikat yaratish (Python 3.8+)")
    p.add_argument("--name", default="Xoleric")
    p.add_argument("--course", default="Frontend dasturlash: HTML, CSS, JavaScript va React asoslari")
    p.add_argument("--issuer", default="xolerc · ta'lim markazi")
    p.add_argument("--date", default="", type=valid_date, help="YYYY-MM-DD (bo'sh bo'lsa bugun)")
    p.add_argument("--lang", choices=("uz", "en"), default="uz")
    p.add_argument("--serial", default="")
    p.add_argument("--out", default="output/sertifikat.svg")
    args = p.parse_args()

    limits = {"name": (args.name, 34), "course": (args.course, 160),
              "issuer": (args.issuer, 50), "serial": (args.serial, 24)}
    for field, (value, limit) in limits.items():
        if len(value) > limit:
            p.error(f"--{field} {limit} belgidan oshmasligi kerak")

    serial = args.serial or new_serial()
    date = format_date(args.date, args.lang)
    svg = build_svg(args.name, args.course, args.issuer, date, args.lang, serial)
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(svg, encoding="utf-8")
    print(f"Sertifikat yaratildi: {out}  ({serial})")


if __name__ == "__main__":
    main()
