# Sertifikat generatori

Ism, kurs nomi va sana kiritib, chiroyli **SVG / PNG / PDF sertifikat** yaratadigan kichik dastur. Ma'lumotlar brauzerdan chiqmaydi — backend, hisob va reklama yo'q (interfeys shriftlari Google Fonts CDN dan yuklanadi; sertifikatning o'zi tizim shriftlaridan foydalanadi).

## Ishga tushirish

```bash
cd Projects/sertifikat
python3 -m http.server 8080
```

Keyin `http://localhost:8080` ni oching. Yoki shunchaki `index.html` ni brauzerda oching.

- **PNG yuklab olish** — 2400 × 1700 px rasm
- **SVG yuklab olish** — vektor (cheksiz masshtab)
- **Chop etish / PDF** — A4 landshaft (brauzer chop etish oynasi orqali)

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

Tayyor namuna: [`output/xoleric-sertifikat.svg`](output/xoleric-sertifikat.svg) (vektor), `.png` (2400 × 1700) va `.pdf` (A4 landshaft o'lchamli raster ko'rinish). Vektor PDF kerak bo'lsa, SVG'ni brauzerda ochib **Chop etish / PDF** dan foydalaning.

CLI faqat SVG yaratadi; PNG va PDF faqat veb-interfeysda mavjud.

## GitHub'ga yuklash

Bu repoda commit'lar **GPG bilan imzolangan** (`commit.gpgsign = true`). GitHub'da "Verified" belgisi chiqishi uchun imzo kalitini akkauntingizga qo'shish kerak:

Kalit allaqachon [`gpg-public-key.asc`](gpg-public-key.asc) faylida saqlangan. Uni **Settings → SSH and GPG keys → New GPG key** ga joylang. Yangi nusxasini olish uchun:

```bash
gpg --armor --export 2BB7F3A6E2E3202F > gpg-public-key.asc
```

(Muqobil: `ssh-add -L` dagi SSH kalitini "Signing key" sifatida qo'shish.)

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
