// Seasonal theming. The Christmas look is shown from 20 November to
// 6 January (Epiphany). Set NEXT_PUBLIC_SEASON=christmas to force it on
// (e.g. for previews) or NEXT_PUBLIC_SEASON=off to switch it off.
//
// Note: statically rendered pages evaluate this at build time, so a deploy
// inside the window shows the theme until the next deploy.

export type Season = "christmas" | null;

export function currentSeason(now: Date = new Date()): Season {
  const override = process.env.NEXT_PUBLIC_SEASON;
  if (override === "christmas") return "christmas";
  if (override === "off") return null;

  const month = now.getMonth(); // 0 = January
  const day = now.getDate();
  const inWindow =
    (month === 10 && day >= 20) || month === 11 || (month === 0 && day <= 6);
  return inWindow ? "christmas" : null;
}

export const isChristmas = (now?: Date) => currentSeason(now) === "christmas";

/** New Year's Eve promotion: the Christmas window, but only until 31 Dec. */
export function isSilvesterPromo(now: Date = new Date()) {
  return isChristmas(now) && now.getMonth() !== 0;
}
