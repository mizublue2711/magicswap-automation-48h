import React from 'react';
import { CarouselCoverSlideSchema } from '../../../configs/schemas/GraphicProps.schema';
import { z } from 'zod';

type SlideCoverProps = z.infer<typeof CarouselCoverSlideSchema>;

export const SlideCover: React.FC<SlideCoverProps> = ({
  badge,
  headline,
  subheadline,
  heroImageUrl,
  ctaText,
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
        justifyContent: 'space-between',
        padding: '90px 80px',
        position: 'relative',
        boxSizing: 'border-box',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Background Glow */}
      <div
        style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 600,
          height: 600,
          borderRadius: 999,
          background: 'radial-gradient(circle, rgba(83, 34, 255, 0.45) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Top Header */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        {badge && (
          <div
            style={{
              display: 'inline-block',
              padding: '10px 24px',
              borderRadius: 999,
              backgroundColor: '#E5243B',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: 2,
              textTransform: 'uppercase',
              marginBottom: 28,
            }}
          >
            {badge}
          </div>
        )}
        <h1
          style={{
            fontSize: 72,
            lineHeight: 1.05,
            fontWeight: 900,
            letterSpacing: '-0.03em',
            margin: '0 0 20px 0',
            maxWidth: 900,
          }}
        >
          {headline}
        </h1>
        {subheadline && (
          <p
            style={{
              fontSize: 32,
              color: '#9CA3AF',
              lineHeight: 1.3,
              margin: 0,
              maxWidth: 820,
            }}
          >
            {subheadline}
          </p>
        )}
      </div>

      {/* Hero Visual Card */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          height: 580,
          borderRadius: 36,
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          backgroundColor: '#151821',
          boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img
          src={heroImageUrl}
          alt={headline}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => {
            (e.currentTarget as HTMLElement).style.display = 'none';
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 30,
            left: 30,
            right: 30,
            padding: '18px 24px',
            backgroundColor: 'rgba(11, 13, 19, 0.8)',
            backdropFilter: 'blur(16px)',
            borderRadius: 20,
            border: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontSize: 24, fontWeight: 700, color: '#F3B755' }}>
            Instant AI Fit Try-On
          </span>
          <span style={{ fontSize: 20, fontWeight: 600, color: '#9CA3AF' }}>4 Outfits Ready</span>
        </div>
      </div>

      {/* Footer CTA */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid rgba(255, 255, 255, 0.12)',
          paddingTop: 32,
        }}
      >
        <span style={{ fontSize: 28, fontWeight: 800, color: '#FFFFFF', letterSpacing: 1 }}>
          {ctaText}
        </span>
        <span style={{ fontSize: 24, fontWeight: 700, color: '#5322FF' }}>MagicSwap</span>
      </div>
    </div>
  );
};
