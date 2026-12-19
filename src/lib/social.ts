// symetric's own social accounts. Paste each profile URL here once the
// account is live and the footer shows it; while a value is null, nothing is
// shown. Never link an account that doesn't exist yet: a visitor arriving from
// a Reel checks whether the account is real.
export const SOCIAL: { label: string; href: string | null }[] = [
  { label: "Instagram", href: null },
  { label: "TikTok", href: null },
];

export const socialLinks = SOCIAL.filter((s): s is { label: string; href: string } => s.href !== null);
