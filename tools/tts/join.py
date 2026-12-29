"""後製並組成一個景點一個 MP3。用法：python join.py <id>

輸出 work/<id>.mp3 和 work/<id>.sizes.json（各段位元組數）。
"""
import json, re, subprocess as sp, sys
from pathlib import Path
import numpy as np, soundfile as sf

W = Path(__file__).parent / 'work'
pid = sys.argv[1]
parts = json.loads((W / f'{pid}.json').read_text())
waves = [sf.read(W / f'{pid}-{i}.wav')[0] for i in range(len(parts))]
F = 'highpass=f=100,equalizer=f=3000:width_type=o:width=1.4:g=4,acompressor=threshold=-28dB:ratio=5:attack=3:release=100'
RAW = ['-f', 'f32le', '-ac', '1']


def ff(x, args, **kw):
    return sp.run(['ffmpeg', '-hide_banner', '-nostats', *RAW, '-ar', str(kw.get('ar', 22050)), '-i', '-', *args],
                  input=np.float32(x).tobytes(), stdout=sp.PIPE, stderr=sp.PIPE, check=True)


def lufs(x):
    log = ff(x, ['-af', F + ',ebur128', '-f', 'null', '-']).stderr.decode()
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', log)[-1])


gain = round(-8.5 - lufs(np.concatenate(waves)), 1)
out, sizes = b'', []
for x in waves:
    # 每段開頭加 0.5 秒空白（藍牙耳機開頭偏小）
    af = f'{F},volume={gain}dB,alimiter=limit=0.89:level=false:attack=3:release=60,volume=-1.2dB,adelay=500'
    y = np.frombuffer(ff(x, ['-af', af, *RAW, '-ar', '44100', '-']).stdout, np.float32)
    # APP 依位元組數切段：固定 64 kbps、不用位元儲存池、沒有檔頭
    mp3 = ff(y, ['-c:a', 'libmp3lame', '-b:a', '64k', '-reservoir', '0', '-write_xing', '0',
                 '-id3v2_version', '0', '-map_metadata', '-1', '-f', 'mp3', '-'], ar=44100).stdout
    assert mp3[0] == 0xff
    sizes.append(len(mp3))
    out += mp3
(W / f'{pid}.mp3').write_bytes(out)
(W / f'{pid}.sizes.json').write_text(json.dumps(sizes))
print('增益', gain, '總長', round(len(out) / 8000), '秒', [round(s / 8000) for s in sizes])
