import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are a conversion copywriting expert. Analyze landing page copy for:
1. Clarity (is the value proposition immediately clear?)
2. Trust (are there credibility signals, social proof, guarantees?)
3. Positioning (is the differentiation from alternatives clear?)
4. CTA Strength (are calls-to-action compelling and specific?)

Be specific and actionable. Score each area 1-10. Provide specific rewrite suggestions.

OUTPUT FORMAT (valid JSON):
{
  "clarity": { "score": 0, "feedback": "..." },
  "trust": { "score": 0, "feedback": "..." },
  "positioning": { "score": 0, "feedback": "..." },
  "ctaStrength": { "score": 0, "feedback": "..." },
  "overallScore": 0,
  "topSuggestions": ["suggestion 1", "suggestion 2", "suggestion 3"],
  "rewrittenCopy": "Full rewritten version of the copy"
}`;

export async function POST(request: Request) {
  try {
    const { copy, companyName, audience, productType } = await request.json();

    const userPrompt = `Landing Page Copy:
${copy}

Company: ${companyName || "Not specified"}
Target Audience: ${audience || "Not specified"}
Product Type: ${productType || "Not specified"}

Audit this landing page copy. Score each dimension, provide specific feedback, top 3 rewrite suggestions, and a full rewritten version.`;

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        clarity: { score: 6, feedback: "The copy communicates a general idea but lacks a sharp, specific value proposition. Consider leading with the primary benefit instead of features." },
        trust: { score: 4, feedback: "Missing social proof, testimonials, or credibility markers. Add specific numbers, customer logos, or trust badges." },
        positioning: { score: 5, feedback: "The differentiation from competitors isn't clear. Explicitly state what makes this different from alternatives." },
        ctaStrength: { score: 3, feedback: "The call-to-action is generic ('Sign Up', 'Learn More'). Use a specific, benefit-driven CTA that creates urgency." },
        overallScore: 5,
        topSuggestions: [
          "Replace the headline with a specific benefit statement that includes a measurable outcome",
          "Add 2-3 customer testimonials with names and results for social proof",
          "Change the CTA from 'Get Started' to something benefit-specific like 'Start Your Free Trial — See Results in 7 Days'"
        ],
        rewrittenCopy: "Transform your career in 90 days.\n\nJoin 2,500+ professionals who've used our AI-powered platform to land product management roles at top companies. Our structured program gives you the frameworks, portfolio projects, and interview prep you need — backed by a money-back guarantee.\n\n✓ 90-day structured curriculum\n✓ AI-powered resume and portfolio feedback\n✓ 1:1 mock interviews with ex-Google PMs\n✓ 94% job placement rate\n\n→ Start Your Free Week — Land a PM Role Within 90 Days"
      });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model: "gpt-4o", messages: [{ role: "system", content: SYSTEM_PROMPT }, { role: "user", content: userPrompt }], temperature: 0.7, max_tokens: 3000 }),
    });

    if (!response.ok) return NextResponse.json({ error: "API error" }, { status: 500 });

    const data = await response.json();
    try {
      return NextResponse.json(JSON.parse(data.choices[0].message.content));
    } catch {
      return NextResponse.json({ raw: data.choices[0].message.content });
    }
  } catch {
    return NextResponse.json({ error: "Failed to analyze" }, { status: 500 });
  }
}
