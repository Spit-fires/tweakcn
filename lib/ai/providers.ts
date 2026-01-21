import "server-only";

import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

// Pollinations AI - Free AI API with OpenAI-compatible endpoint
// Using Gemini models only:
// - gemini-search: Gemini 3 Flash (for theme generation with advanced reasoning)
// - gemini-fast: Gemini 2.5 Flash Lite (for base chat and prompt enhancement)
const pollinations = createOpenAICompatible({
  name: "pollinations",
  baseURL: "https://text.pollinations.ai/openai",
});

export const baseProviderOptions = {};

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
