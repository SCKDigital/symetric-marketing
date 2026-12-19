// The app's store listings. While a URL is null, the site doesn't show a
// button for that store: every "Get the app" ends on "Coming soon" and the
// waitlist instead of a button that goes nowhere. Paste the real listing URLs
// here the day they're public, and the buttons appear everywhere at once.
export const APP_STORE_URL: string | null = null;
export const PLAY_STORE_URL: string | null = null;

export const storesLive = APP_STORE_URL !== null || PLAY_STORE_URL !== null;
