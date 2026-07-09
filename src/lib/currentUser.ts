// The API has no auth/session concept (see DECISIONS.md) — this is a hardcoded
// stand-in for "the logged-in user", used by routes/_app.my-updates.tsx to filter.
export const CURRENT_USER_ID = 'user-1'
