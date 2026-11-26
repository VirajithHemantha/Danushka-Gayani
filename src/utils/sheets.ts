// Not connected: RSVPs and wishes stay in the guest's browser only.
// To connect a Google Sheet, paste the Apps Script Web App URL here
// (Deploy > Manage deployments > Web app URL), or set VITE_GOOGLE_APPS_SCRIPT_URL
// in .env / Vercel environment variables. See google-apps-script/SETUP.md.
const FALLBACK_SCRIPT_URL = '';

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
