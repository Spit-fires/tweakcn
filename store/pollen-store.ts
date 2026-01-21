import { create } from "zustand";
import { persist } from "zustand/middleware";

interface PollenStore {
  apiKey: string | null;
  setApiKey: (key: string | null) => void;
  clearApiKey: () => void;
}

export const usePollenStore = create<PollenStore>()(
  persist(
    (set) => ({
      apiKey: null,
      setApiKey: (key) => set({ apiKey: key }),
      clearApiKey: () => set({ apiKey: null }),
    }),
    {
      name: "pollen-storage",
    }
  )
);

// Pollinations "Bring Your Own Pollen" auth URL
export const POLLINATIONS_AUTH_URL = "https://enter.pollinations.ai/authorize";

export function getPollinationsAuthUrl(redirectUrl: string) {
  // Validate the redirect URL to prevent injection attacks
  let validatedUrl: string;
  try {
    const url = new URL(redirectUrl);
    // Only allow http and https protocols
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("Invalid protocol");
    }
    validatedUrl = url.toString();
  } catch {
    // Fall back to current origin if URL is invalid
    validatedUrl = typeof window !== "undefined" ? window.location.origin : "";
  }

  const params = new URLSearchParams({
    redirect_url: validatedUrl,
    permissions: "profile,balance",
    models: "gemini-fast,gemini-search",
    expiry: "30",
  });
  return `${POLLINATIONS_AUTH_URL}?${params.toString()}`;
}

// Extract API key from URL fragment after redirect
export function extractPollenApiKeyFromUrl(): string | null {
  if (typeof window === "undefined") return null;

  const hash = window.location.hash.slice(1); // Remove the #
  if (!hash) return null;

  const params = new URLSearchParams(hash);
  return params.get("api_key");
}
