"""把做好的 MP3 放進 audio/，並更新 places.js 的 bytes 和 version。用法：python install.py <id>"""
import json, re, shutil, sys
from pathlib import Path

HERE = Path(__file__).parent
ROOT = HERE.parent.parent
pid = sys.argv[1]
sizes = json.loads((HERE / f'work/{pid}.sizes.json').read_text())
s = (ROOT / 'places.js').read_text()

end = s.index(f"url: 'audio/{pid}.mp3'")
start = s.rfind('guide: {', 0, end)
block = s[start:end]
it = iter(sizes)
block, n = re.subn(r"(where: '[^']*', bytes: )\d+", lambda m: m[1] + str(next(it)), block)
assert n == len(sizes), '段數和 places.js 不一致'
tail, n = re.subn(r'version: (\d+), bytes: \d+', lambda m: f'version: {int(m[1]) + 1}, bytes: {sum(sizes)}', s[end:], count=1)
assert n == 1

shutil.copy(HERE / f'work/{pid}.mp3', ROOT / f'audio/{pid}.mp3')
(ROOT / 'places.js').write_text(s[:start] + block + tail)
print('已安裝', pid, '。記得把 sw.js 的 CACHE 版本號加一。')
