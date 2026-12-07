// gerar-titulos.js
const opentype = require('opentype.js');
const fs = require('fs');

const FONTE = 'assets/Royal Delight.ttf'; // ajuste se o nome for outro
const titulos = ['sobre', 'projetos', 'stack', 'stats', 'contato'];
const size = 72, pad = 12;

if (!fs.existsSync(FONTE)) {
  console.error('FONTE NÃO ENCONTRADA:', FONTE);
  console.error('Arquivos em assets:', fs.existsSync('assets') ? fs.readdirSync('assets') : 'pasta assets não existe');
  process.exit(1);
}

try {
  const buf = fs.readFileSync(FONTE);
  const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));

  for (const t of titulos) {
    const path = font.getPath(t, 0, 0, size);
    const b = path.getBoundingBox();
    const w = Math.ceil(b.x2 - b.x1 + pad * 2);
    const h = Math.ceil(b.y2 - b.y1 + pad * 2);
    const d = path.toPathData(2);
    fs.writeFileSync(`assets/titulo-${t}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#e0aaff"/><stop offset="1" stop-color="#9d4edd"/>
  </linearGradient></defs>
  <path transform="translate(${pad - b.x1} ${pad - b.y1})" d="${d}" fill="url(#g)"/>
</svg>`);
    console.log('gerado: assets/titulo-' + t + '.svg');
  }
} catch (e) {
  console.error('ERRO:', e.message);
}