// pages/api/analyze.js
// Claude API proxy — API key stays server-side, never sent to browser

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { farmData, locName, score } = req.body;

  if (!farmData || !locName || score === undefined) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const d = farmData;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-5",
        max_tokens: 1200,
        messages: [
          {
            role: "user",
            content: `You are Kapas.ai, a satellite farm intelligence system for Indian agricultural lenders.

Farm: ${locName}
NDVI: ${d.ndvi} | 30-day trend: ${d.trend > 0 ? "+" : ""}${d.trend}
Crop detected: ${d.cropType} | Health: ${d.health} | Irrigation: ${d.irrigation}
Soil moisture: ${d.sm}% | Rainfall 30d: ${d.r30}mm | 90d: ${d.r90}mm
Land surface temp: ${d.lst}°C | Water index: ${d.wi} | Risk score: ${score}/100
Farm area: ${d.area}ha | Yield estimate: ${d.yld} qtl/ha | Groundwater: ${d.gw}m
District avg NDVI: ${d.davg}

Return ONLY a valid JSON object. No markdown, no explanation, just the JSON.

English (professional, factual, no lending recommendation):
Hindi (simple everyday Hindi a village farmer can understand, no jargon)

{
  "cropSummary": "2 sentences crop health observation for bank officer",
  "waterSummary": "2 sentences water/weather observation for bank officer",
  "comparisonNote": "1 sentence this farm vs district average",
  "flags": ["flag 1", "flag 2", "flag 3"],
  "flagLevels": ["red|amber|green", "red|amber|green", "red|amber|green"],
  "incomeRange": "₹XX,000 – ₹XX,000",
  "seasonOutlook": "1 sentence factual current season reading",
  "cropStatusHindi": "2 sentences crop condition in simple Hindi",
  "waterStatusHindi": "2 sentences water/rain situation in simple Hindi",
  "mainSamasya": "1 sentence main issue in simple Hindi, or कोई बड़ी समस्या नहीं if good",
  "khetKiHalat": "अच्छी or ठीक-ठाक or चिंताजनक",
  "khetKiHalatMsg": "2-3 sentences in simple Hindi for farmer explaining situation",
  "incomeHindi": "₹XX,000 से ₹XX,000 के बीच"
}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Claude API error:", errorText);
      return res.status(502).json({ error: "Claude API error", detail: errorText });
    }

    const data = await response.json();
    const text = data.content.map((b) => b.text || "").join("");
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    return res.status(200).json(parsed);
  } catch (err) {
    console.error("Server error:", err);
    return res.status(500).json({ error: "Internal server error", detail: err.message });
  }
}
