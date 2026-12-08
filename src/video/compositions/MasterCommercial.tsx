import React from 'react';
import { Series, AbsoluteFill } from 'remotion';
import { VideoProps } from '../../../configs/schemas/VideoProps.schema';
import { HookScene } from '../sequences/01_HookScene';
import { UIWorkflowScene } from '../sequences/02_UIWorkflowScene';
import { LookbookScene } from '../sequences/03_LookbookScene';
import { OutroScene } from '../sequences/04_OutroScene';

export const MasterCommercial: React.FC<VideoProps> = ({
  hook,
  workflow,
  lookbook,
  outro,
}) => {
  // Timing distribution across ~23 seconds @ 30fps = 690 frames total
  // 1. Hook Scene: 0-5s (150 frames)
  // 2. UI Workflow Scene: 5-10s (150 frames)
  // 3. Lookbook Scene: 10-21s (330 frames)
  // 4. Outro Scene: 21-23s (60 frames)

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0D13' }}>
      <Series>
        <Series.Sequence durationInFrames={150}>
          <HookScene {...hook} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={150}>
          <UIWorkflowScene {...workflow} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={330}>
          <LookbookScene lookbook={lookbook} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={60}>
          <OutroScene {...outro} />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
