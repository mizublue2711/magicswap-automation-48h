import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from 'remotion';
import { LookbookItem } from '../../../configs/schemas/VideoProps.schema';
import { MOTION_PRESETS } from '../../shared/tokens/motion';

interface LookbookSceneProps {
  lookbook: LookbookItem[];
}

export const LookbookScene: React.FC<LookbookSceneProps> = ({ lookbook }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 330 frames total across 4 outfits (~82 frames each)
  const framesPerOutfit = 330 / 4;
  const currentIndex = Math.min(3, Math.floor(frame / framesPerOutfit));
  const activeOutfit = lookbook[currentIndex];
  const relativeFrame = frame % framesPerOutfit;

  // Outfit entrance spring
  const outfitSpring = spring({
    frame: relativeFrame,
    fps,
    config: MOTION_PRESETS.snappy,
  });

  const scale = interpolate(relativeFrame, [0, framesPerOutfit], [1.02, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#0B0D13',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '70px 30px',
      }}
    >
      {/* Visual Plate Layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          zIndex: 1,
        }}
      >
        <Img
          src={staticFile(activeOutfit.plateUrl)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => {
            (e.currentTarget as HTMLElement).style.display = 'none';
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(11,13,19,0.4) 0%, transparent 35%, rgba(11,13,19,0.85) 100%)',
          }}
        />
      </div>

      {/* Outfit Number Badge */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          transform: `translateY(${interpolate(outfitSpring, [0, 1], [-20, 0])}px)`,
          opacity: outfitSpring,
        }}
      >
        <div
          style={{
            padding: '6px 16px',
            borderRadius: 20,
            backgroundColor: 'rgba(255, 255, 255, 0.18)',
            backdropFilter: 'blur(12px)',
            color: '#FFFFFF',
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: 1,
          }}
        >
          LOOK {currentIndex + 1} OF 4
        </div>
        <div
          style={{
            padding: '6px 14px',
            borderRadius: 20,
            backgroundColor: '#5322FF',
            color: '#FFFFFF',
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          MagicSwap AI
        </div>
      </div>

      {/* Outfit Caption HUD */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          backgroundColor: 'rgba(11, 13, 19, 0.85)',
          backdropFilter: 'blur(14px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: 20,
          padding: '20px 24px',
          transform: `translateY(${interpolate(outfitSpring, [0, 1], [30, 0])}px)`,
          opacity: outfitSpring,
        }}
      >
        <div style={{ color: '#F3B755', fontSize: 12, fontWeight: 800, letterSpacing: 1.5, marginBottom: 4 }}>
          {activeOutfit.poseDescription.toUpperCase()}
        </div>
        <div style={{ color: '#FFFFFF', fontSize: 24, fontWeight: 800, marginBottom: 4 }}>
          {activeOutfit.outfitName}
        </div>
        <div style={{ color: '#9CA3AF', fontSize: 14 }}>{activeOutfit.subtitleText}</div>
      </div>
    </div>
  );
};
