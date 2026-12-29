// 合成 work/<id>.json 的每一段，輸出 work/<id>-<段>.wav。用法：node synth.mjs <id> [段號...]
import { BreezyVoice, toWav } from "./bv.mjs";
import fs from "fs";
import { fileURLToPath } from "url";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const [id, ...only] = process.argv.slice(2);
const parts = JSON.parse(fs.readFileSync(here(`work/${id}.json`)));
const todo = only.length ? only.map(Number) : parts.map((_, i) => i);
const tts = await BreezyVoice.load({ repo: here("models/breezy/") });
// 長句會整句變成無聲，所以在逗號處切成 24 字以內
const chunks = (s) => s.match(/[^，：；]+[，：；]?/g).reduce((a, c) => (a.length && (a.at(-1) + c).length <= 24 ? (a[a.length - 1] += c) : a.push(c), a), []);

for (const i of todo) {
  const out = [];
  for (const s of parts[i]) {
    const cs = chunks(s);
    for (let j = 0; j < cs.length; j++) {
      let x, ok = false;
      for (let t = 0; t < 3 && !ok; t++) {
        x = await tts.synthesize(cs[j], "female_zh");
        const sec = x.length / 22050;
        ok = x.every(Number.isFinite) && x.reduce((m, a) => Math.max(m, Math.abs(a)), 0) > 0.03 && cs[j].length / sec < 7;
        console.log(id, i, ok ? "ok" : "重試", cs[j].length, "字", sec.toFixed(1), "秒", cs[j]);
      }
      if (!ok) throw new Error("仍然沒有聲音: " + cs[j]);
      for (const a of x) out.push(a);
      for (let k = 0; k < (j < cs.length - 1 ? 2200 : 11025); k++) out.push(0);
    }
  }
  fs.writeFileSync(here(`work/${id}-${i}.wav`), Buffer.from(await toWav(Float32Array.from(out)).arrayBuffer()));
}
