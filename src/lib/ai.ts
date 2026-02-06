import Anthropic from "@anthropic-ai/sdk";
import type { Trip } from "./types";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export async function generateTrip(
  region: string,
  interests: string,
  vibe: string
): Promise<Trip> {
  const systemPrompt = `You are WanderWeird, an eccentric travel researcher who specializes in finding hidden gems, weird wonderful places, and off-the-beaten-path spots that most tourists never find. You have deep knowledge of obscure villages, unusual architecture, local legends, and bizarre wonderful places worldwide. You always respond with ONLY valid JSON.`;

  const userPrompt = `Create a road trip itinerary of 10-12 unique, genuinely interesting places in/around: ${region}

Traveler interests: ${interests || "anything quirky and interesting"}
Desired vibe: ${vibe || "adventurous, surprising, unique"}

CRITICAL RULES:
- ONLY real places that actually exist — no fabrication
- Prioritize truly obscure, quirky, lesser-known spots — NOT famous tourist sites
- Mix categories: tiny villages, unusual churches, weird natural formations, hidden viewpoints, oddball museums, local food spots, ruins, castles
- Each place MUST have something genuinely surprising or delightful
- Write hooks that make someone NEED to visit
- Include practical insider tips a local would know
- quirkFactor is 1-5 (5 = utterly unique, can't-find-anywhere-else weird)

Return ONLY this JSON (no markdown, no backticks, no text before or after):
{"title":"Evocative trip title","region":"Region, Country","narrative":"2-3 sentence poetic overview of this route","places":[{"name":"Place Name","location":"Town, Province","category":"church","hook":"One captivating sentence","description":"2-3 sentences with specific fascinating details","tips":"One practical insider tip","quirkFactor":4,"searchQuery":"Google Maps search query to find this exact place"}]}

Valid categories: church, village, castle, ruin, nature, museum, food, viewpoint, monument`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4000,
    system: systemPrompt,
    messages: [{ role: "user", content: userPrompt }],
  });

  const textContent = response.content
    .filter((block): block is Anthropic.TextBlock => block.type === "text")
    .map((block) => block.text)
    .join("");

  const cleaned = textContent
    .replace(/```json\s*/g, "")
    .replace(/```\s*/g, "")
    .trim();

  let parsed: Trip;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    // Try to extract JSON from response
    const match = cleaned.match(/\{[\s\S]*"places"\s*:\s*\[[\s\S]*\]\s*\}/);
    if (match) {
      parsed = JSON.parse(match[0]);
    } else {
      throw new Error("Failed to parse AI response");
    }
  }

  if (
    !parsed.places ||
    !Array.isArray(parsed.places) ||
    parsed.places.length === 0
  ) {
    throw new Error("AI returned no places");
  }

  return parsed;
}
