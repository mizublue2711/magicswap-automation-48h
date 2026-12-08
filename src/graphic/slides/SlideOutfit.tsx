import React from 'react';
import { CarouselOutfitSlideSchema } from '../../../configs/schemas/GraphicProps.schema';
import { z } from 'zod';

type SlideOutfitProps = z.infer<typeof CarouselOutfitSlideSchema>;

export const SlideOutfit: React.FC<SlideOutfitProps> = ({
  badge,
  headline,
  subheadline,
  outfitIndex,
  outfitName,
  beforeImageUrl,
  afterImageUrl,
  promptSnippet,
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
        padding: '80px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Header */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div
            style={{
              padding: '8px 20px',
              borderRadius: 999,
              backgroundColor: '#5322FF',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: 20,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            {badge || `LOOK 0${outfitIndex}`}
          </div>
          <span style={{ fontSize: 24, fontWeight: 800, color: '#F3B755' }}>
            0{outfitIndex} / 04
          </span>
        </div>
        <h2 style={{ fontSize: 56, fontWeight: 900, margin: '0 0 12px 0' }}>{headline}</h2>
        {subheadline && <p style={{ fontSize: 26, color: '#9CA3AF', margin: 0 }}>{subheadline}</p>}
      </div>

      {/* Before / After Comparison Grid */}
      <div style={{ display: 'flex', gap: 24, height: 680 }}>
        {/* Before Tile */}
        <div
          style={{
            flex: 1,
            borderRadius: 28,
            overflow: 'hidden',
            position: 'relative',
            backgroundColor: '#151821',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <img
            src={beforeImageUrl}
            alt="Before"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              (e.currentTarget as HTMLElement).style.display = 'none';
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 20,
              left: 20,
              padding: '6px 14px',
              borderRadius: 8,
              backgroundColor: 'rgba(0,0,0,0.7)',
              fontSize: 18,
              fontWeight: 800,
            }}
          >
            ORIGINAL
          </div>
        </div>

        {/* After Tile */}
        <div
          style={{
            flex: 1.3,
            borderRadius: 28,
            overflow: 'hidden',
            position: 'relative',
            backgroundColor: '#151821',
            border: '2px solid #5322FF',
            boxShadow: '0 20px 50px rgba(83, 34, 255, 0.25)',
          }}
        >
          <img
            src={afterImageUrl}
            alt={outfitName}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              (e.currentTarget as HTMLElement).style.display = 'none';
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 20,
              left: 20,
              padding: '6px 16px',
              borderRadius: 8,
              backgroundColor: '#5322FF',
              fontSize: 18,
              fontWeight: 800,
              color: '#FFFFFF',
            }}
          >
            MAGIC SWAP AI
          </div>
        </div>
      </div>

      {/* Prompt Snippet Banner */}
      <div
        style={{
          padding: '20px 28px',
          borderRadius: 18,
          backgroundColor: '#151821',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <span style={{ fontSize: 24 }}>✨</span>
        <span style={{ fontSize: 20, color: '#D1D5DB', fontWeight: 600 }}>
          Prompt: &quot;{promptSnippet}&quot;
        </span>
      </div>
    </div>
  );
};
