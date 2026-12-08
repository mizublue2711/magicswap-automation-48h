import React from 'react';
import { AsoHeaderProps } from '../../../configs/schemas/GraphicProps.schema';

export const AsoStoreHeader: React.FC<AsoHeaderProps> = ({
  width = 3840,
  height = 1646,
  title,
  subtitle,
  brandColor = '#5322FF',
  featureBadges,
}) => {
  return (
    <div
      style={{
        width,
        height,
        backgroundColor: '#0B0D13',
        color: '#F7F8FA',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 220px',
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Background radial gradient spotlights */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          left: '20%',
          width: 1400,
          height: 1400,
          borderRadius: 999,
          background: `radial-gradient(circle, ${brandColor}40 0%, transparent 65%)`,
          filter: 'blur(120px)',
        }}
      />

      {/* Left Column: Headlines & Feature Badges */}
      <div style={{ maxWidth: 1800, zIndex: 10 }}>
        {/* App Title Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 16,
            padding: '16px 36px',
            borderRadius: 999,
            backgroundColor: `${brandColor}25`,
            border: `2px solid ${brandColor}80`,
            marginBottom: 40,
          }}
        >
          <span style={{ fontSize: 32 }}>✨</span>
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              letterSpacing: 2,
              color: '#FFFFFF',
              textTransform: 'uppercase',
            }}
          >
            NEXT-GEN AI CREATIVE SUITE
          </span>
        </div>

        {/* Store Title */}
        <h1
          style={{
            fontSize: 140,
            lineHeight: 1.02,
            fontWeight: 900,
            letterSpacing: '-0.04em',
            margin: '0 0 32px 0',
          }}
        >
          {title}
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 48,
            lineHeight: 1.3,
            color: '#9CA3AF',
            margin: '0 0 60px 0',
            maxWidth: 1600,
          }}
        >
          {subtitle}
        </p>

        {/* Feature Pill Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
          {featureBadges.map((badge) => (
            <div
              key={badge}
              style={{
                padding: '20px 42px',
                borderRadius: 24,
                backgroundColor: '#151821',
                border: '2px solid rgba(255, 255, 255, 0.15)',
                fontSize: 34,
                fontWeight: 700,
                color: '#FFFFFF',
                boxShadow: '0 12px 30px rgba(0,0,0,0.4)',
              }}
            >
              ✓ {badge}
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Triple Mockup Visual representation */}
      <div
        style={{
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 36,
        }}
      >
        <div
          style={{
            width: 440,
            height: 900,
            borderRadius: 54,
            backgroundColor: '#151821',
            border: '4px solid rgba(255, 255, 255, 0.15)',
            transform: 'rotate(-5deg) translateY(40px)',
            boxShadow: '0 40px 100px rgba(0,0,0,0.7)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 30,
            textAlign: 'center',
          }}
        >
          <span style={{ fontSize: 60, marginBottom: 20 }}>👗</span>
          <span style={{ fontSize: 32, fontWeight: 800 }}>Instant Try-On</span>
        </div>

        <div
          style={{
            width: 490,
            height: 1000,
            borderRadius: 60,
            backgroundColor: '#151821',
            border: `4px solid ${brandColor}`,
            boxShadow: `0 50px 120px rgba(0,0,0,0.8), 0 0 60px ${brandColor}55`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 30,
            textAlign: 'center',
          }}
        >
          <span style={{ fontSize: 80, marginBottom: 20 }}>✨</span>
          <span style={{ fontSize: 38, fontWeight: 900 }}>Magic Studio</span>
          <span style={{ fontSize: 24, color: '#9CA3AF', marginTop: 10 }}>Zero Fitting Room</span>
        </div>

        <div
          style={{
            width: 440,
            height: 900,
            borderRadius: 54,
            backgroundColor: '#151821',
            border: '4px solid rgba(255, 255, 255, 0.15)',
            transform: 'rotate(5deg) translateY(40px)',
            boxShadow: '0 40px 100px rgba(0,0,0,0.7)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 30,
            textAlign: 'center',
          }}
        >
          <span style={{ fontSize: 60, marginBottom: 20 }}>📸</span>
          <span style={{ fontSize: 32, fontWeight: 800 }}>Pro Lighting</span>
        </div>
      </div>
    </div>
  );
};
