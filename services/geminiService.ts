
import { GoogleGenAI, Type } from "@google/genai";
import { StrategyRequest, StrategyResponse } from "../types";

export const generateCampaignStrategy = async (request: StrategyRequest): Promise<StrategyResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Actúa como un consultor político senior de clase mundial. Genera una estrategia de campaña para:
  Candidato: ${request.candidateName}
  Ubicación: ${request.location}
  Metas: ${request.mainGoals}
  Corriente Política: ${request.politicalCurrent}
  
  La respuesta debe ser profesional, inspiradora y basada en datos.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          brief: {
            type: Type.STRING,
            description: "Resumen ejecutivo de la estrategia.",
          },
          keyPillars: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Pilares clave de la campaña.",
          },
          recommendedActions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Acciones recomendadas inmediatas.",
          },
        },
        required: ["brief", "keyPillars", "recommendedActions"],
      },
    },
  });

  try {
    return JSON.parse(response.text.trim()) as StrategyResponse;
  } catch (e) {
    console.error("Error parsing Gemini response:", e);
    throw new Error("No se pudo procesar la estrategia. Inténtalo de nuevo.");
  }
};
