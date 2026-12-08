import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from 'remotion';
import { HookSceneProps } from '../../../configs/schemas/VideoProps.schema';
import { DynamicSubtitle } from '../../shared/ui/DynamicSubtitle';
import { MOTION_PRESETS } from '../../shared/tokens/motion';

export const HookScene: React.FC<HookSceneProps> = ({
  type,
  videoPlateUrl,
  scriptLine,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle natural zoom-in (anti-plastic, authentic UGC camera feel)
  const cameraScale = interpolate(frame, [0, 150], [1.0, 1.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const badgeSpring = spring({
    frame,
    fps,
    config: MOTION_PRESETS.punchy,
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
        padding: '80px 40px',
      }}
    >
      {/* Background Plate */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${cameraScale})`,
          transformOrigin: 'center center',
          zIndex: 1,
        }}
      >
        <Img
          src={staticFile(videoPlateUrl)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => {
            (e.currentTarget as HTMLElement).style.display = 'none';
          }}
        />
        {/* Natural gradient vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at center, transparent 40%, rgba(11, 13, 19, 0.7) 100%)',
          }}
        />
      </div>

      {/* Top Hook Badge */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          alignSelf: 'flex-start',
          transform: `translateY(${interpolate(badgeSpring, [0, 1], [-30, 0])}px)`,
          opacity: badgeSpring,
        }}
      >
        <div
          style={{
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: type === 'return_bags' ? '#E5243B' : '#5322FF',
            color: '#FFFFFF',
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: 1,
            textTransform: 'uppercase',
            boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
          }}
        >
          {type === 'return_bags' ? 'Shopping Reality Check' : 'Holiday Style Problem'}
        </div>
      </div>

      {/* Dynamic Subtitle HUD */}
      <div style={{ position: 'relative', zIndex: 10, marginBottom: 40 }}>
        <DynamicSubtitle text={scriptLine} startFrame={10} fontSize={28} />
      </div>
    </div>
  );
};
