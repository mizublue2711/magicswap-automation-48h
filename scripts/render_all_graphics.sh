#!/usr/bin/env bash
set -e

echo "🚀 [GRAPHIC ENGINE] Starting Batch Graphic Stills Rendering..."
mkdir -p out/graphics

echo "▶ Rendering ASO Store Header (3840x1646)..."
npx remotion still src/index.ts AsoStoreHeader out/graphics/aso_product_page_header_3840x1646.png

echo "▶ Rendering 6 Instagram Carousel Slides (1080x1350)..."
for i in {1..6}
do
  echo "  -> Slide $i..."
  npx remotion still src/index.ts InstagramCarousel-Slide$i out/graphics/ig_carousel_slide_0$i.png
done

echo "✅ [GRAPHIC ENGINE] ASO Header and 6 Instagram Carousel slides rendered into out/graphics/"
