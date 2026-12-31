// Ask Miftah feature configuration.
// Future-phase features remain disabled until approved for release.

export const MIFTAH_RELEASE_PHASE = 1;

export const MIFTAH_FEATURES = Object.freeze({
  type: true,
  speak: false,
  kids: false,
  enhancedAccessibility: false,
  communityVoice: false,
  microphone: false,
  readAloud: false,
  largeText: true,
  highContrast: true,
  languageSelection: true,
  suggestedQuestions: true,
});

export type MiftahFeature = keyof typeof MIFTAH_FEATURES;

export function isMiftahFeatureEnabled(
  feature: MiftahFeature
): boolean {
  return MIFTAH_FEATURES[feature];
}