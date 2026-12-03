// Danushka & Gayani's Google Sheet (see google-apps-script/SETUP.md).
// VITE_GOOGLE_APPS_SCRIPT_URL in .env / Vercel overrides this if set.
const FALLBACK_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwWge_sR1x1oEgE_Ff13Z4GTUkL-M6qwdxPz_cup2C1JVcKMK-EhGWfbOCX3z_ybKFkvw/exec';

export const GOOGLE_SCRIPT_URL: string =
  import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL || FALLBACK_SCRIPT_URL;

export interface SheetWish {
  name: string;
  message: string;
  createdAt: string;
}

// Apps Script does not send CORS headers on POST, so the response is opaque and we can only detect network errors.
export const submitToSheet = async (sheet: 'RSVP' | 'WISH', fields: Record<string, string>) => {
  // Demo mode: pretend it was sent so the form still shows its thank-you state.
  if (!GOOGLE_SCRIPT_URL) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return;
  }

  const payload = new FormData();
  payload.append('sheet', sheet);
  Object.entries(fields).forEach(([key, value]) => payload.append(key, value));

  await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: payload });
};

export const fetchWishes = async (): Promise<SheetWish[]> => {
  if (!GOOGLE_SCRIPT_URL) return [];

  const response = await fetch(`${GOOGLE_SCRIPT_URL}?action=wishes`);
  const data = await response.json();
  return data.ok && Array.isArray(data.wishes) ? data.wishes : [];
};
