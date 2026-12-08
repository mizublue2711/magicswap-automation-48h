import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { OutroSceneProps } from '../../../configs/schemas/VideoProps.schema';
import { StoreBadges } from '../../shared/ui/StoreBadges';
import { MOTION_PRESETS } from '../../shared/tokens/motion';

export const OutroScene: React.FC<OutroSceneProps> = ({
  appName,
  tagline,
  overlayOpacity = 0.8,
  brandColor = '#5322FF',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({
    frame,
    fps,
    config: MOTION_PRESETS.punchy,
  });

  const ctaSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: MOTION_PRESETS.snappy,
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: `rgba(11, 13, 19, ${overlayOpacity})`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 30px',
        textAlign: 'center',
      }}
    >
      {/* Background Pulse Glow */}
      <div
        style={{
          position: 'absolute',
          width: 400,
          height: 400,
          borderRadius: 999,
          backgroundColor: brandColor,
          opacity: 0.25,
          filter: 'blur(80px)',
        }}
      />

      {/* App Branding */}
      <div
        style={{
          zIndex: 10,
          transform: `scale(${interpolate(logoSpring, [0, 1], [0.8, 1])})`,
          opacity: logoSpring,
          marginBottom: 20,
        }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: 22,
            backgroundColor: brandColor,
            margin: '0 auto 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 16px 40px ${brandColor}66`,
          }}
        >
          <span style={{ fontSize: 40 }}>✨</span>
        </div>
        <div
          style={{
            fontSize: 42,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: -1,
            marginBottom: 8,
          }}
        >
          {appName}
        </div>
        <div
          style={{
            fontSize: 13,
            fontWeight: 800,
            color: '#9CA3AF',
            letterSpacing: 2,
            textTransform: 'uppercase',
          }}
        >
          {tagline}
        </div>
      </div>

      {/* CTA Section */}
      <div
        style={{
          zIndex: 10,
          marginTop: 24,
          transform: `translateY(${interpolate(ctaSpring, [0, 1], [20, 0])}px)`,
          opacity: ctaSpring,
        }}
      >
        <div
          style={{
            padding: '14px 28px',
            borderRadius: 14,
            backgroundColor: '#FFFFFF',
            color: '#0B0D13',
            fontSize: 16,
            fontWeight: 800,
            marginBottom: 24,
            boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
          }}
        >
          Download Free on iOS & Android
        </div>
        <StoreBadges />
      </div>
    </div>
  );
};
