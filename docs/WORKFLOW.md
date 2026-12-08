# MAGICSWAP AUTOMATION PIPELINE: WORKFLOW ARCHITECTURE

## 1. Dual-Track Automation Architecture
The repository separates generative asset production and code composition into deterministic, verifiable tiers:
1. **Generative Track**: Pre-renders raw AI plates, photorealistic skin textures, and UI elements.
2. **Code Automation Track (Remotion Engine)**: Ingests assets strictly via Zod contracts and coordinates camera movement, motion physics, and typography mathematically based on virtual frame time.

## 2. 4-Sequence Commercial Video Timeline (Master ~23s @ 30fps)
- **Act I: 01_HookScene (0–5s / Frames 0–150)**: High-retention authentic UGC talking head / pile of return shopping bags.
- **Act II: 02_UIWorkflowScene (5–10s / Frames 150–300)**: 3-step rapid interactive UI flow (Pick Template -> Upload Selfie -> Swap).
- **Act III: 03_LookbookScene (10–21s / Frames 300–630)**: High-speed showcase of 4 outfits (Deep Red Velvet, Crimson Tweed, Polka Dot, G7X Flash).
- **Act IV: 04_OutroScene (21–23s / Frames 630–690)**: Dark obsidian overlay (80%), vibrant brand purple glow, dynamic store badges, and download CTA.

## 3. Safe-Zone Clamping Engine
All UI and subtitles query `src/shared/utils/safeZones.ts` ensuring critical action and text elements remain 100% visible across TikTok, Instagram Reels, and Feed ratios.
