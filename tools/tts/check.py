"""用語音辨識比對文稿，抓漏句（抓不到聲調）。用法：python check.py <id>"""
import difflib, json, re, subprocess as sp, sys
from pathlib import Path
import numpy as np, soundfile as sf, sherpa_onnx
from pypinyin import lazy_pinyin

HERE = Path(__file__).parent
pid = sys.argv[1]
parts = json.loads((HERE / f'work/{pid}.json').read_text())
model = next((HERE / 'models/asr').glob('sherpa*'))
asr = sherpa_onnx.OfflineRecognizer.from_sense_voice(
    model=str(model / 'model.int8.onnx'), tokens=str(model / 'tokens.txt'), language='zh', use_itn=False, num_threads=4)
han = lambda t: re.sub('[^\u4e00-\u9fff]', '', t)


def resample(x):
    return np.frombuffer(sp.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', '22050', '-ac', '1', '-i', '-',
                                 '-f', 'f32le', '-ar', '16000', '-ac', '1', '-'],
                                input=np.float32(x).tobytes(), stdout=sp.PIPE, check=True).stdout, np.float32)


for i, sentences in enumerate(parts):
    x = sf.read(HERE / f'work/{pid}-{i}.wav')[0]
    nz = np.flatnonzero(x != 0)
    gaps = np.flatnonzero(np.diff(nz) > 8000)  # 句與句之間的全靜音
    starts, ends = np.r_[nz[0], nz[gaps + 1]], np.r_[nz[gaps], nz[-1]]
    x = x / max(np.abs(x).max(), 1e-6) * 0.8
    heard = ''
    for a, b in zip(starts, ends):
        stream = asr.create_stream()
        stream.accept_waveform(16000, resample(np.r_[np.zeros(4000), x[a:b + 1], np.zeros(4000)]))
        asr.decode_stream(stream)
        heard += han(stream.result.text)
    want = han(''.join(sentences))
    m = difflib.SequenceMatcher(None, lazy_pinyin(want), lazy_pinyin(heard), autojunk=False)
    diff = ' '.join(f'{want[a:b]}→{heard[c:d]}' for t, a, b, c, d in m.get_opcodes() if t != 'equal')
    print(i, '%.1f%%' % (100 * m.ratio()), diff)
