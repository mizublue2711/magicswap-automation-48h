import React from 'react';
import { CarouselOutroSlideSchema } from '../../../configs/schemas/GraphicProps.schema';
import { z } from 'zod';

type SlideOutroProps = z.infer<typeof CarouselOutroSlideSchema>;

export const SlideOutro: React.FC<SlideOutroProps> = ({
  badge,
  headline,
  tagline,
  ctaHeadline,
}) => {
  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        backgroundColor: '#0B0D13',
        color: '#F7F8FA',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '90px 80px',
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Background Accent Sphere */}
      <div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          borderRadius: 999,
          background: 'radial-gradient(circle, rgba(83, 34, 255, 0.35) 0%, transparent 70%)',
          filter: 'blur(90px)',
        }}
      />

      {/* Badge */}
      {badge && (
        <div
          style={{
            zIndex: 10,
            padding: '10px 24px',
            borderRadius: 999,
            backgroundColor: '#5322FF',
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: 22,
            letterSpacing: 2,
            marginBottom: 32,
          }}
        >
          {badge}
        </div>
      )}

      {/* App Icon */}
      <div
        style={{
          zIndex: 10,
          width: 140,
          height: 140,
          borderRadius: 36,
          backgroundColor: '#5322FF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 64,
          marginBottom: 32,
          boxShadow: '0 24px 60px rgba(83, 34, 255, 0.5)',
        }}
      >
        ✨
      </div>

      {/* Headline & CTA */}
      <h1
        style={{
          zIndex: 10,
          fontSize: 72,
          lineHeight: 1.1,
          fontWeight: 900,
          letterSpacing: '-0.03em',
          margin: '0 0 20px 0',
          maxWidth: 900,
        }}
      >
        {ctaHeadline || headline}
      </h1>

      <p
        style={{
          zIndex: 10,
          fontSize: 30,
          color: '#9CA3AF',
          lineHeight: 1.4,
          maxWidth: 820,
          margin: '0 0 48px 0',
        }}
      >
        {tagline}
      </p>

      {/* Download Action Box */}
      <div
        style={{
          zIndex: 10,
          backgroundColor: '#151821',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: 28,
          padding: '28px 48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
        }}
      >
        <span style={{ fontSize: 26, fontWeight: 800, color: '#FFFFFF' }}>
          Available Free on iOS & Android
        </span>
        <div style={{ display: 'flex', gap: 20 }}>
          <div
            style={{
              padding: '12px 28px',
              borderRadius: 12,
              backgroundColor: '#000000',
              border: '1px solid rgba(255,255,255,0.2)',
              fontSize: 20,
              fontWeight: 700,
            }}
          >
             App Store
          </div>
          <div
            style={{
              padding: '12px 28px',
              borderRadius: 12,
              backgroundColor: '#000000',
              border: '1px solid rgba(255,255,255,0.2)',
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            ▶ Google Play
          </div>
        </div>
      </div>
    </div>
  );
};
