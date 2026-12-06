# Sertifikat generatori

Ism, kurs nomi va sana kiritib, chiroyli **SVG / PNG / PDF sertifikat** yaratadigan kichik dastur. Ma'lumotlar brauzerdan chiqmaydi — backend, hisob va reklama yo'q.

## Ishga tushirish

```bash
cd Projects/sertifikat
python3 -m http.server 8080
```

Keyin `http://localhost:8080` ni oching. Yoki shunchaki `index.html` ni brauzerda oching.

- **PNG yuklab olish** — 2400 × 1700 px rasm
- **SVG yuklab olish** — vektor (cheksiz masshtab)
- **Chop etish / PDF** — A4 landshaft

## Terminal orqali (CLI)

```bash
python3 tools/generate.py \
  --name "Xoleric" \
  --course "Frontend dasturlash asoslari" \
  --issuer "xolerc · ta'lim markazi" \
  --date 2026-12-06 \
  --lang uz \
  --out output/sertifikat.svg
```

`--lang en` bilan inglizcha versiya yaratiladi. Sana berilmasa bugungi kunda ishlatiladi.

Tayyor namuna: [`output/xoleric-sertifikat.svg`](output/xoleric-sertifikat.svg), `.png`, `.pdf`.

## GitHub'ga yuklash

Bu repoda commit'lar **GPG bilan imzolangan** (`commit.gpgsign = true`). GitHub'da "Verified" belgisi chiqishi uchun imzo kalitini akkauntingizga qo'shish kerak:

```bash
gpg --armor --export 2BB7F3A6E2E3202F
```

Chiqgan kalitni **Settings → SSH and GPG keys → New GPG key** ga joylang. (Muqobil: `ssh-add -L` dagi SSH kalitini "Signing key" sifatida qo'shish.)

Keyin GitHub'da yangi repo ochib (`xolerc/sertifikat`, **README bilan emas**, bo'sh) quyidagilarni bajaring:

```bash
cd Projects/sertifikat
git remote add origin git@github.com:xolerc/sertifikat.git
git push -u origin main
```

SSH ulanishi allaqachon ishlaydi: `ssh -T git@github.com` → `Hi xolerc!`.

## Tuzilma

```
index.html            interfeys
styles.css            stillar
app.js                SVG yaratish, yuklab olish, chop etish
tools/generate.py     terminal generatori
output/               tayyor sertifikatlar
```
