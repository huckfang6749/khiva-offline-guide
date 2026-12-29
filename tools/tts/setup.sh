#!/usr/bin/env bash
# 安裝套件並下載模型（約 700 MB）。需要 node、python3、ffmpeg、curl。
set -euo pipefail
cd "$(dirname "$0")"
npm ci
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt

HF=https://huggingface.co/gnehs/BreezyVoice-ONNX/resolve/main
for f in text_encoder.onnx llm_step.onnx flow_encoder.onnx flow_estimator.onnx hift.onnx speech_embedding.f16 \
  sos_task.f32 tokenizer/multilingual.tiktoken tokenizer/special_tokens.json voices/female_zh.json voices/female_zh.feat.f16; do
  mkdir -p "models/breezy/$(dirname "$f")"
  [ -f "models/breezy/$f" ] || { curl -fL -o "models/breezy/$f.part" "$HF/$f" && mv "models/breezy/$f.part" "models/breezy/$f"; }
done

ASR=sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17
mkdir -p models/asr
[ -d "models/asr/$ASR" ] || curl -fL "https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/$ASR.tar.bz2" | tar -xj -C models/asr
