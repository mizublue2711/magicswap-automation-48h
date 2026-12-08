import { z } from 'zod';

export const HexColorRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;

export const HookScenePropsSchema = z.object({
  type: z.enum(['ugc_talking', 'return_bags']),
  videoPlateUrl: z.string().min(1, 'videoPlateUrl must not be empty'),
  scriptLine: z.string().min(1, 'scriptLine must not be empty'),
  audioUrl: z.string().min(1, 'audioUrl must not be empty'),
});

export const WorkflowScenePropsSchema = z.object({
  appUiMockupUrl: z.string().min(1, 'appUiMockupUrl must not be empty'),
  selfieAssetUrl: z.string().min(1, 'selfieAssetUrl must not be empty'),
  selectedTemplateName: z.string().min(1, 'selectedTemplateName must not be empty'),
});

export const LookbookItemSchema = z.object({
  outfitName: z.string().min(1, 'outfitName must not be empty'),
  plateUrl: z.string().min(1, 'plateUrl must not be empty'),
  poseDescription: z.string().min(1, 'poseDescription must not be empty'),
  subtitleText: z.string().min(1, 'subtitleText must not be empty'),
});

export const OutroScenePropsSchema = z.object({
  appName: z.string().min(1, 'appName must not be empty'),
  tagline: z.literal('AI PHOTO & VIDEO GENERATOR'),
  overlayOpacity: z.number().min(0).max(1).default(0.8),
  brandColor: z.string().regex(HexColorRegex, 'brandColor must be a valid hex string (e.g. #5322FF)'),
});

export const VideoPropsSchema = z.object({
  id: z.string().min(1),
  aspectRatio: z.enum(['9:16', '4:5', '1:1']),
  fps: z.number().int().positive().default(30),
  durationInFrames: z.number().int().positive().default(690), // ~23s @ 30fps
  hook: HookScenePropsSchema,
  workflow: WorkflowScenePropsSchema,
  lookbook: z.array(LookbookItemSchema).length(4, 'Lookbook must contain exactly 4 outfits'),
  outro: OutroScenePropsSchema,
});

export type VideoProps = z.infer<typeof VideoPropsSchema>;
export type HookSceneProps = z.infer<typeof HookScenePropsSchema>;
export type WorkflowSceneProps = z.infer<typeof WorkflowScenePropsSchema>;
export type LookbookItem = z.infer<typeof LookbookItemSchema>;
export type OutroSceneProps = z.infer<typeof OutroScenePropsSchema>;
