// 讀 places.js，把一個景點的文稿拆成句子、數字寫成國字，存到 work/<id>.json
const fs = require('fs'), path = require('path'), vm = require('vm');
const id = process.argv[2], box = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../../places.js'), 'utf8') + ';this.o=PLACES', box);
const place = box.o.find((x) => x.id === id && x.guide);
if (!place) { console.error('places.js 裡沒有這個景點的導覽：' + id); process.exit(1); }
const D = '零一二三四五六七八九';
const num = (n) => {
  if (n >= 10000) throw new Error('數字太大，請在文稿裡直接寫國字：' + n);
  let s = '', zero = false;
  [[1000, '千'], [100, '百'], [10, '十'], [1, '']].forEach(([u, w]) => {
    const d = Math.floor(n / u) % 10;
    if (!d) { zero = !!s; return; }
    if (zero) s += '零';
    zero = false;
    s += (d === 2 && u >= 100 ? '兩' : D[d]) + w;
  });
  return s.replace(/^一十/, '十') || '零';
};
const conv = (t) => t
  .replace(/2500(?=\s*年)/g, '兩千五百') // 年數，不是年份
  .replace(/(\d{4})(?=\s*(年|到|或))/g, (m) => [...m].map((d) => D[d]).join('')) // 年份逐字唸
  .replace(/\d+\.\d+/g, (m) => { const [a, b] = m.split('.'); return num(+a) + '點' + [...b].map((d) => D[d]).join(''); })
  .replace(/\d+/g, (m) => num(+m))
  .replace(/\s+/g, '');
const out = place.guide.parts.map((p) => p.text.flatMap((t) => conv(t).match(/[^。？！；]+[。？！；]?[」』）]*/g)));
fs.mkdirSync(path.join(__dirname, 'work'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'work', id + '.json'), JSON.stringify(out));
console.log(out.map((s, i) => `[${i}] ${s.join(' / ')}`).join('\n'));
