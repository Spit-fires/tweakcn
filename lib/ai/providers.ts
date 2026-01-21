import "server-only";

import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

// Pollinations AI - Free AI API with OpenAI-compatible endpoint
// Using Gemini models only:
// - gemini-search: Gemini 3 Flash (for theme generation with advanced reasoning)
// - gemini-fast: Gemini 2.5 Flash Lite (for base chat and prompt enhancement)

export const baseProviderOptions = {};

// Create a Pollinations provider with optional API key for "Bring Your Own Pollen"
export function createPollinationsProvider(apiKey?: string | null) {
  return createOpenAICompatible({
    name: "pollinations",
    baseURL: "https://text.pollinations.ai/openai",
    headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : undefined,
  });
}

// Default provider (no API key - uses free tier)
const pollinations = createPollinationsProvider();

// Define models for different purposes
const models = {
  base: pollinations("gemini-fast"),
  "theme-generation": pollinations("gemini-search"),
  "prompt-enhancement": pollinations("gemini-fast"),
} as const;

type ModelId = keyof typeof models;

export const myProvider = {
  languageModel: (id: ModelId) => models[id],
};

// Provider with custom API key for "Bring Your Own Pollen"
export function getProviderWithApiKey(apiKey: string | null) {
  const provider = createPollinationsProvider(apiKey);
  return {
    languageModel: (id: ModelId) => {
      switch (id) {
        case "base":
          return provider("gemini-fast");
        case "theme-generation":
          return provider("gemini-search");
        case "prompt-enhancement":
          return provider("gemini-fast");
      }
    },
  };
}
