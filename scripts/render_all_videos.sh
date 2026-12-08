#!/usr/bin/env bash
set -e

echo "🚀 [RENDER ENGINE] Starting Batch Video Rendering..."
mkdir -p out/videos

echo "▶ Rendering Master 9:16..."
npx remotion render src/index.ts MasterCommercial-9x16 out/videos/master_commercial_9x16.mp4

echo "▶ Rendering Master 4:5..."
npx remotion render src/index.ts MasterCommercial-4x5 out/videos/master_commercial_4x5.mp4

echo "▶ Rendering Master 1:1..."
npx remotion render src/index.ts MasterCommercial-1x1 out/videos/master_commercial_1x1.mp4

echo "▶ Rendering Variant 1 (Male Try-on 9:16)..."
npx remotion render src/index.ts Variant1-MaleTryon-9x16 out/videos/variant1_male_9x16.mp4

echo "▶ Rendering Variant 2 (Return Bag Hook 9:16)..."
npx remotion render src/index.ts Variant2-ReturnHook-9x16 out/videos/variant2_return_hook_9x16.mp4

echo "✅ [RENDER ENGINE] All 5 video deliverables rendered into out/videos/"
