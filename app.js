(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const W = 1200;
  const H = 850;

  const t = {
    uz: {
      title: 'SERTIFIKAT',
      awarded: 'Ushbu sertifikat quyidagi shaxsga berildi',
      courseIntro: 'Quyidagi kursni muvaffaqiyatli yakunlaganligi uchun taqdim etiladi',
      date: 'Sana',
      signature: 'Imzo',
      issuer: 'Beruvchi tashkilot',
      serial: 'Sertifikat №',
      seal: 'TASDIQLANGAN',
      place: 'Toshkent, O\'zbekiston'
    },
    en: {
      title: 'CERTIFICATE',
      awarded: 'This certificate is proudly presented to',
      courseIntro: 'for successfully completing the course',
      date: 'Date',
      signature: 'Signature',
      issuer: 'Issued by',
      serial: 'Certificate ID',
      seal: 'VERIFIED',
      place: 'Tashkent, Uzbekistan'
    }
  };

  const form = $('form');
  const preview = $('preview');
  const printArea = $('print-area');

  function newSerial() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let suffix = '';
    for (let i = 0; i < 4; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
    return `XLR-${new Date().getFullYear()}-${suffix}`;
  }

  function fmtDate(value, lang) {
    if (!value) return new Intl.DateTimeFormat(lang === 'uz' ? 'uz-UZ' : 'en-GB', {
      day: 'numeric', month: 'long', year: 'numeric'
    }).format(new Date());
    const [y, m, d] = value.split('-').map(Number);
    return new Intl.DateTimeFormat(lang === 'uz' ? 'uz-UZ' : 'en-GB', {
      day: 'numeric', month: 'long', year: 'numeric'
    }).format(new Date(y, m - 1, d));
  }

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'
  })[c]);

  function wrap(text, maxChars) {
    const words = String(text).trim().split(/\s+/);
    const lines = [];
    let current = '';
    for (const word of words) {
      if (!current) { current = word; continue; }
      if ((current + ' ' + word).length > maxChars) {
        lines.push(current);
        current = word;
      } else {
        current += ' ' + word;
      }
    }
    if (current) lines.push(current);
    return lines.slice(0, 4);
  }

  function svgText(x, y, content, opts = {}) {
    const {
      size = 20, fill = '#1b2c4b', weight = 400, anchor = 'middle',
      family = 'Georgia, "Times New Roman", serif', spacing = 0,
      italic = false, opacity = 1
    } = opts;
    return `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${fill}" ` +
      `font-family="${family}" font-size="${size}" font-weight="${weight}" ` +
      `letter-spacing="${spacing}" font-style="${italic ? 'italic' : 'normal'}" ` +
      `opacity="${opacity}">${content}</text>`;
  }

  function buildSvg() {
    const lang = $('lang').value;
    const tr = t[lang];
    const name = esc($('name').value.trim() || '—');
    const issuer = esc($('issuer').value.trim() || 'xolerc · ta\'lim markazi');
    const serial = esc($('serial').value.trim() || newSerial());
    const date = esc(fmtDate($('date').value, lang));
    const course = esc($('course').value.trim() || '—');
    const courseLines = wrap(course, 48);
    const nameSize = name.length > 26 ? 44 : name.length > 18 ? 52 : 62;

    const lines = courseLines.map((line, i) =>
      svgText(600, 468 + i * 36, line, { size: 25, weight: 700, fill: '#1b2c4b' })
    ).join('');

    const bottomShift = Math.max(0, (courseLines.length - 2) * 36);

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${tr.title}">
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="#c9a227" opacity=".16"/>
    </pattern>
    <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fffdf6"/>
      <stop offset="1" stop-color="#f6f0df"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#paper)"/>
  <rect width="${W}" height="${H}" fill="url(#dots)"/>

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

  ${svgText(600, 114, '✦', { size: 26, fill: '#c9a227' })}
  ${svgText(600, 176, tr.title, { size: 56, weight: 700, spacing: 13, fill: '#16294a' })}
  <path d="M330 200 H520 M680 200 H870" stroke="#c9a227" stroke-width="1.4"/>
  <path d="M600 191 l9 9 -9 9 -9 -9z" fill="#c9a227"/>

  ${svgText(600, 252, tr.awarded, {
    size: 19, fill: '#6d6046', family: 'Arial, Helvetica, sans-serif'
  })}

  ${svgText(600, 330, name, { size: nameSize, italic: true, weight: 600, fill: '#13284a' })}
  <path d="M360 352 H840" stroke="#c9a227" stroke-width="1.2" opacity=".8"/>

  ${svgText(600, 410, tr.courseIntro, {
    size: 17, fill: '#6d6046', family: 'Arial, Helvetica, sans-serif'
  })}
  ${lines}

  <g transform="translate(600, ${628 + bottomShift})">
    <circle r="48" fill="#fffdf6" stroke="#c9a227" stroke-width="2"/>
    <circle r="40" fill="none" stroke="#16294a" stroke-width="1" opacity=".55"/>
    ${svgText(0, 2, '✦', { size: 24, fill: '#c9a227' })}
    ${svgText(0, 22, tr.seal, {
      size: 8.5, fill: '#16294a', spacing: 1.2, family: 'Arial, Helvetica, sans-serif', weight: 700
    })}
  </g>

  <path d="M150 ${708 + bottomShift} H440 M760 ${708 + bottomShift} H1050" stroke="#1b2c4b" stroke-width="1" opacity=".65"/>
  ${svgText(150, 732 + bottomShift, tr.signature, {
    size: 15, anchor: 'start', fill: '#6d6046', family: 'Arial, Helvetica, sans-serif'
  })}
  ${svgText(1050, 732 + bottomShift, issuer, {
    size: 19, anchor: 'end', weight: 700, fill: '#16294a'
  })}
  ${svgText(1050, 752 + bottomShift, tr.issuer, {
    size: 12, anchor: 'end', fill: '#6d6046', family: 'Arial, Helvetica, sans-serif'
  })}

  <path d="M70 780 H1130" stroke="#c9a227" stroke-width="1" opacity=".55"/>
  ${svgText(70, 801, `${tr.serial}: ${serial}`, {
    size: 12.5, anchor: 'start', fill: '#6d6046', family: 'Arial, Helvetica, sans-serif'
  })}
  ${svgText(1130, 801, `${tr.date}: ${date} · github.com/xolerc`, {
    size: 12.5, anchor: 'end', fill: '#6d6046', family: 'Arial, Helvetica, sans-serif'
  })}
</svg>`;
  }

  function render() {
    const svg = buildSvg();
    preview.innerHTML = svg;
    printArea.innerHTML = svg;
  }

  function fileName() {
    const name = $('name').value.trim().toLowerCase().replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '');
    return `sertifikat-${name || 'xoleric'}`;
  }

  function saveBlob(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadSvg() {
    saveBlob(new Blob([buildSvg()], { type: 'image/svg+xml;charset=utf-8' }), `${fileName()}.svg`);
  }

  function downloadPng() {
    const svg = buildSvg();
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = W * 2;
      canvas.height = H * 2;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fffdf6';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => blob && saveBlob(blob, `${fileName()}.png`), 'image/png');
    };
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;
  }

  form.addEventListener('input', render);
  form.addEventListener('submit', (e) => e.preventDefault());
  $('regen').addEventListener('click', () => { $('serial').value = newSerial(); render(); });
  $('download-svg').addEventListener('click', downloadSvg);
  $('download-png').addEventListener('click', downloadPng);
  $('print').addEventListener('click', () => window.print());

  $('date').valueAsDate = new Date();
  $('serial').value = newSerial();
  render();
})();
