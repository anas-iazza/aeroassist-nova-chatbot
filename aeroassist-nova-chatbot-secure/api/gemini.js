// Vercel Serverless Function
// Route sécurisée pour appeler Google Gemini sans exposer la clé API côté navigateur.
//
// À configurer dans Vercel :
// Settings > Environment Variables > GEMINI_API_KEY = ta_nouvelle_clé

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Méthode non autorisée" });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: "Clé API Gemini non configurée côté serveur"
      });
    }

    let body = req.body;
    if (typeof body === "string") {
      try {
        body = JSON.parse(body);
      } catch (error) {
        return res.status(400).json({ error: "Corps JSON invalide" });
      }
    }

    const model = body?.model || process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const contents = body?.contents;

    if (!Array.isArray(contents) || contents.length === 0) {
      return res.status(400).json({ error: "Aucun contenu envoyé à Gemini" });
    }

    const payload = {
      contents,
      systemInstruction: body.systemInstruction,
      generationConfig: body.generationConfig || {
        temperature: 0.7,
        maxOutputTokens: 1500,
        topP: 0.95
      },
      safetySettings: body.safetySettings || [
        { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_NONE" },
        { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_NONE" },
        { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_NONE" },
        { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_NONE" }
      ]
    };

    // Nettoyer les champs undefined pour éviter les erreurs JSON inutiles.
    Object.keys(payload).forEach((key) => {
      if (payload[key] === undefined) delete payload[key];
    });

    const geminiUrl =
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${apiKey}`;

    const response = await fetch(geminiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json().catch(async () => ({
      error: await response.text().catch(() => "Réponse Gemini illisible")
    }));

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    return res.status(200).json(data);
  } catch (error) {
    console.error("Erreur serveur Gemini:", error);
    return res.status(500).json({
      error: "Erreur serveur pendant l'appel Gemini",
      details: error.message
    });
  }
};
