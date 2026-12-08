import fs from 'fs';
import path from 'path';
import { VideoPropsSchema } from '../configs/schemas/VideoProps.schema';
import { AsoHeaderPropsSchema, InstagramCarouselPropsSchema } from '../configs/schemas/GraphicProps.schema';

const rootDir = path.resolve(__dirname, '..');
const videosDir = path.join(rootDir, 'configs/videos');
const graphicsDir = path.join(rootDir, 'configs/graphics');

let errorCount = 0;

console.log('🔍 [SSOT VALIDATION] Auditing configuration JSON contracts...\n');

// 1. Validate Video Configs
const videoFiles = fs.readdirSync(videosDir).filter(f => f.endsWith('.json'));
for (const file of videoFiles) {
  const filePath = path.join(videosDir, file);
  try {
    const rawData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    VideoPropsSchema.parse(rawData);
    console.log(`✅ [VIDEO CONFIG PASS]: ${file}`);
  } catch (err: any) {
    console.error(`❌ [VIDEO CONFIG FAIL]: ${file}`);
    console.error(err.errors || err.message);
    errorCount++;
  }
}

// 2. Validate ASO Header Config
const asoPath = path.join(graphicsDir, 'aso_header.json');
try {
  const rawAso = JSON.parse(fs.readFileSync(asoPath, 'utf-8'));
  AsoHeaderPropsSchema.parse(rawAso);
  console.log(`✅ [GRAPHIC CONFIG PASS]: aso_header.json`);
} catch (err: any) {
  console.error(`❌ [GRAPHIC CONFIG FAIL]: aso_header.json`);
  console.error(err.errors || err.message);
  errorCount++;
}

// 3. Validate Instagram Carousel Config
const igPath = path.join(graphicsDir, 'ig_carousel.json');
try {
  const rawIg = JSON.parse(fs.readFileSync(igPath, 'utf-8'));
  InstagramCarouselPropsSchema.parse(rawIg);
  console.log(`✅ [GRAPHIC CONFIG PASS]: ig_carousel.json`);
} catch (err: any) {
  console.error(`❌ [GRAPHIC CONFIG FAIL]: ig_carousel.json`);
  console.error(err.errors || err.message);
  errorCount++;
}

console.log('\n----------------------------------------');
if (errorCount > 0) {
  console.error(`💥 FAIL-FAST: Detected ${errorCount} schema contract violation(s). Build aborted.`);
  process.exit(1);
} else {
  console.log('🛡️ ALL DATA CONTRACTS VERIFIED (PASS-0 SSOT)');
  process.exit(0);
}
