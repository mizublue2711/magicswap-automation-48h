import React from 'react';
import { Composition, Still } from 'remotion';
import { MasterCommercial } from './video/compositions/MasterCommercial';
import { AsoStoreHeader } from './graphic/compositions/AsoStoreHeader';
import { InstagramCarouselSlideRenderer } from './graphic/compositions/InstagramCarousel';
import { VideoPropsSchema } from '../configs/schemas/VideoProps.schema';
import { AsoHeaderPropsSchema, CarouselSlideSchema } from '../configs/schemas/GraphicProps.schema';

import masterFemaleConfig from '../configs/videos/master_female.json';
import variant1MaleConfig from '../configs/videos/variant1_male.json';
import variant2ReturnConfig from '../configs/videos/variant2_return_hook.json';
import asoHeaderConfig from '../configs/graphics/aso_header.json';
import igCarouselConfig from '../configs/graphics/ig_carousel.json';

export const Root: React.FC = () => {
  return (
    <>
      {/* MASTER COMMERCIAL: 9:16 (1080x1920) */}
      <Composition
        id="MasterCommercial-9x16"
        component={MasterCommercial}
        durationInFrames={690}
        fps={30}
        width={1080}
        height={1920}
        schema={VideoPropsSchema}
        defaultProps={{
          ...(masterFemaleConfig as any),
          aspectRatio: '9:16',
        }}
      />

      {/* MASTER COMMERCIAL: 4:5 (1080x1350) */}
      <Composition
        id="MasterCommercial-4x5"
        component={MasterCommercial}
        durationInFrames={690}
        fps={30}
        width={1080}
        height={1350}
        schema={VideoPropsSchema}
        defaultProps={{
          ...(masterFemaleConfig as any),
          aspectRatio: '4:5',
        }}
      />

      {/* MASTER COMMERCIAL: 1:1 (1080x1080) */}
      <Composition
        id="MasterCommercial-1x1"
        component={MasterCommercial}
        durationInFrames={690}
        fps={30}
        width={1080}
        height={1080}
        schema={VideoPropsSchema}
        defaultProps={{
          ...(masterFemaleConfig as any),
          aspectRatio: '1:1',
        }}
      />

      {/* VARIANT 1: MALE TRY-ON (9:16) */}
      <Composition
        id="Variant1-MaleTryon-9x16"
        component={MasterCommercial}
        durationInFrames={690}
        fps={30}
        width={1080}
        height={1920}
        schema={VideoPropsSchema}
        defaultProps={{
          ...(variant1MaleConfig as any),
          aspectRatio: '9:16',
        }}
      />

      {/* VARIANT 2: RETURN BAG HOOK (9:16) */}
      <Composition
        id="Variant2-ReturnHook-9x16"
        component={MasterCommercial}
        durationInFrames={690}
        fps={30}
        width={1080}
        height={1920}
        schema={VideoPropsSchema}
        defaultProps={{
          ...(variant2ReturnConfig as any),
          aspectRatio: '9:16',
        }}
      />

      {/* GRAPHIC SUITE: ASO STORE HEADER (3840x1646) */}
      <Still
        id="AsoStoreHeader"
        component={AsoStoreHeader}
        width={3840}
        height={1646}
        schema={AsoHeaderPropsSchema}
        defaultProps={asoHeaderConfig as any}
      />

      {/* GRAPHIC SUITE: 6 INSTAGRAM CAROUSEL SLIDES (1080x1350) */}
      {igCarouselConfig.slides.map((slide, index) => (
        <Still
          key={slide.id}
          id={`InstagramCarousel-Slide${index + 1}`}
          component={InstagramCarouselSlideRenderer}
          width={1080}
          height={1350}
          schema={CarouselSlideSchema}
          defaultProps={slide as any}
        />
      ))}
    </>
  );
};
