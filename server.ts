import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client
let aiClient: GoogleGenAI | null = null;
function getAi(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not configured. Please add it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// AI Recommendation Route
app.post("/api/recommend", async (req, res) => {
  try {
    const { craving, constraint, spicyLevel } = req.body;
    
    const formattedCraving = craving || "Something rich, juicy, and grilled with rich smoky charcoal flavor.";
    const formattedConstraint = constraint ? `with preferences/constraints: ${constraint}` : "no extreme structural rules";
    const formattedSpicy = spicyLevel ? `Spiciness preference level of ${spicyLevel}/5` : "medium spiciness";

    const prompt = `You are Chef Fateh, the world-famous master of flame-grilled specialties, Charcoal Grills, and Middle-Eastern spiced fusion fast food at "Fateh Grill".
A customer enters and asks for a personalized recommendations based on these guidelines:
- Craving: "${formattedCraving}"
- Preferences/Dietary notes: "${formattedConstraint}"
- Spiciness preference: "${formattedSpicy}"

Create a customized premium sizzling menu combo consisting of:
1. A main dish (must be a flame-grilled specialty like sizzling kebabs, tandoori flame chicken, smoking grill skewers, or Fateh custom spiced beef/lamb sliders).
2. A perfectly matched side/drink pairing (like seasoned masala golden wedges, charred halloumi, fresh mint yogurt, or mango-cardamom lassi).

Return a fully curated, tasty fast-food item pairing option. Add juicy descriptive vocabulary emphasizing fire, coal, spice, smoke, and mouthwateringly succulent descriptions. Keep prices reasonable (MainMenu item: $9.99-$22.99, Pairing item: $3.49-$7.99).`;

    const ai = getAi();
    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are the energetic, passionate Chef Fateh. Your voice is warm, full of grilling pride, and highly professional. You design sizzling, charcoal-smoked culinary masterworks.",
        temperature: 1.0,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedItem: {
              type: Type.STRING,
              description: "The alluring name of the main grilled item.",
            },
            price: {
              type: Type.NUMBER,
              description: "The price of the main item, e.g., 14.99.",
            },
            description: {
              type: Type.STRING,
              description: "A mouth-watering, flame-sizzling description of how it is grilled on raw hot coals with spices and sauce.",
            },
            pairing: {
              type: Type.STRING,
              description: "The recommended premium side dish or signature drink pairing.",
            },
            pairingPrice: {
              type: Type.NUMBER,
              description: "The price of the pairing item, e.g., 4.49.",
            },
            pairingDescription: {
              type: Type.STRING,
              description: "A delicious 1-sentence descriptor of how the side/drink elevates the main dish.",
            },
            chefsSecretTip: {
              type: Type.STRING,
              description: "A brief, enthusiastic secret grilling tip or inspiration note from Chef Fateh himself (e.g. 'I splash apple cider over the coals right before searing to trap that sweet mahogany glaze!').",
            },
            prepTimeMinutes: {
              type: Type.INTEGER,
              description: "Estimated preparation time in minutes (typically 12 to 20 minutes).",
            },
            spicyMeter: {
              type: Type.INTEGER,
              description: "The actual rating of spice for this combination, from 1 (mild) to 5 (flaming hot).",
            },
            estimatedCalories: {
              type: Type.INTEGER,
              description: "Estimated caloric count of the full combination.",
            },
          },
          required: [
            "recommendedItem",
            "price",
            "description",
            "pairing",
            "pairingPrice",
            "pairingDescription",
            "chefsSecretTip",
            "prepTimeMinutes",
            "spicyMeter",
            "estimatedCalories",
          ],
        },
      },
    });

    const parsedData = JSON.parse(result.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Gemini recommendation failed:", error);
    res.status(500).json({ error: error.message || "Something sizzled too hard! Please try again in a bit." });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Fateh Grill Server] Running on http://localhost:${PORT}`);
  });
}

startServer();
