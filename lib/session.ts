"use client";

// MOCK AUTH — there is no backend yet. This stands in for real auth
// (e.g. Supabase, as the original TrustTag project uses) so the
// signup/login/onboarding/profile pages have something to read and write.
// Swap this module out once there's a real API to talk to.

const STORAGE_KEY = "trusttag-coeliac:session";

export type CoeliacProfile = {
  email: string;
  diagnosis: "diagnosed" | "sensitive" | "lifestyle";
  traceSensitivity: "strict" | "relaxed";
  oatsPolicy: "certified-gf-only" | "any-oats-ok";
  notes: string;
  onboarded: boolean;
};

export const DEFAULT_PROFILE: Omit<CoeliacProfile, "email"> = {
  diagnosis: "diagnosed",
  traceSensitivity: "strict",
  oatsPolicy: "certified-gf-only",
  notes: "",
  onboarded: false,
};

export function getSession(): CoeliacProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CoeliacProfile) : null;
  } catch {
    return null;
  }
}

export function saveSession(profile: CoeliacProfile) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

export function clearSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export function createMockAccount(email: string) {
  const profile: CoeliacProfile = { email, ...DEFAULT_PROFILE };
  saveSession(profile);
  return profile;
}
