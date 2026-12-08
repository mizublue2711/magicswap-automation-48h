import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { WorkflowSceneProps } from '../../../configs/schemas/VideoProps.schema';
import { AppPhoneMockup } from '../../shared/ui/AppPhoneMockup';
import { MOTION_PRESETS } from '../../shared/tokens/motion';

export const UIWorkflowScene: React.FC<WorkflowSceneProps> = ({
  appUiMockupUrl,
  selectedTemplateName,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterSpring = spring({
    frame,
    fps,
    config: MOTION_PRESETS.gentle,
  });

  // Simulated 3-step timeline (Pick -> Upload -> Generate)
  const step = frame < 45 ? 1 : frame < 95 ? 2 : 3;
  const stepLabels = ['1. Select Template', '2. Selfie Upload', '3. Magic Instant Swap'];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#0B0D13',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 24px',
      }}
    >
      {/* Background ambient lighting */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          width: 500,
          height: 500,
          borderRadius: 999,
          background: 'radial-gradient(circle, rgba(83, 34, 255, 0.35) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Step Indicator Header */}
      <div
        style={{
          zIndex: 10,
          marginBottom: 28,
          textAlign: 'center',
          transform: `translateY(${interpolate(enterSpring, [0, 1], [-20, 0])}px)`,
          opacity: enterSpring,
        }}
      >
        <div
          style={{
            fontSize: 12,
            letterSpacing: 2,
            color: '#F3B755',
            fontWeight: 800,
            textTransform: 'uppercase',
            marginBottom: 6,
          }}
        >
          {stepLabels[step - 1]}
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, color: '#FFFFFF' }}>
          One Tap Fit Fitting
        </div>
      </div>

      {/* Phone Mockup Canvas */}
      <div
        style={{
          zIndex: 10,
          transform: `scale(${interpolate(enterSpring, [0, 1], [0.85, 1])})`,
        }}
      >
        <AppPhoneMockup
          screenAssetUrl={appUiMockupUrl}
          templateName={selectedTemplateName}
          glowColor="#5322FF"
        />
      </div>
    </div>
  );
};
