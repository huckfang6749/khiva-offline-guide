# 語音製作程式

把 `places.js` 裡的導覽文稿做成 `audio/<id>.mp3`。只在電腦或雲端執行，手機用不到。

## 第一次

```bash
cd tools/tts
```

```bash
./setup.sh
```

需要 node、python3、ffmpeg。模型約 700 MB，下載到 `models/`，不提交。

## 做語音

先在 `places.js` 寫好文稿（`audio` 填 `version: 0, bytes: 0`，各段 `bytes: 0`），再執行：

```bash
./make.sh west-gate
```

`synth.mjs` 約 1 秒聲音要算 4 秒多（4 核 CPU）。完成後看比對結果，確認沒有整句漏掉，
再把 `sw.js` 的 `CACHE` 版本號加一。

| 檔案 | 做什麼 |
|---|---|
| `text.js` | 文稿拆句，數字寫成國字 |
| `synth.mjs`、`bv.mjs` | BreezyVoice 合成女聲 `female_zh` |
| `trim.py` | 縮短過長的空白 |
| `join.py` | 音量後製，各段組成一個 MP3 |
| `check.py` | 語音辨識比對，抓漏句 |
| `install.py` | 放進 `audio/`，更新 `places.js` |

## 來源與授權

- BreezyVoice（MediaTek Research）與 gnehs 的 ONNX 版：Apache License 2.0。`bv.mjs` 改自其範例程式。
- 比對用的 SenseVoice 模型由 sherpa-onnx 提供下載，授權見該模型頁面。
