/**
 * The free heart meditation, defined once. Both signup views embed this video
 * and the meditation email links to it, so they can never point at different ones.
 */
export const MEDITATION_VIDEO_ID = "FmXDAoPIr_0";
export const MEDITATION_EMBED_URL = `https://www.youtube.com/embed/${MEDITATION_VIDEO_ID}?rel=0`;
export const MEDITATION_WATCH_URL = `https://www.youtube.com/watch?v=${MEDITATION_VIDEO_ID}`;

/** The signup sources that promise the meditation email. */
export const MEDITATION_SIGNUP = {
  page: "heart_opening_meditation",
  popup: "lead_magnet",
} as const;

export function isMeditationSignup(source: string): boolean {
  return (Object.values(MEDITATION_SIGNUP) as string[]).includes(source);
}
