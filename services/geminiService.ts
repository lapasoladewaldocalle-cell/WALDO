import { GoogleGenAI, Type, Schema } from "@google/genai";
import { RhymeResult } from "../types";

const apiKey = process.env.API_KEY;

// Initialize the client
const ai = new GoogleGenAI({ apiKey: apiKey });

const rhymeSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    targetWord: {
      type: Type.STRING,
      description: "La palabra original que el usuario ingresó.",
    },
    definitions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Una o dos definiciones breves de la palabra.",
    },
    perfectRhymes: {
      type: Type.ARRAY,
      description: "Lista de palabras con rima consonante (perfecta).",
      items: {
        type: Type.OBJECT,
        properties: {
          word: { type: Type.STRING, description: "La palabra que rima." },
          syllables: { type: Type.NUMBER, description: "Número de sílabas." },
          definition: { type: Type.STRING, description: "Definición muy breve (3-5 palabras)." },
        },
        required: ["word", "syllables"],
      },
    },
    nearRhymes: {
      type: Type.ARRAY,
      description: "Lista de palabras con rima asonante (imperfecta).",
      items: {
        type: Type.OBJECT,
        properties: {
          word: { type: Type.STRING, description: "La palabra que rima." },
          syllables: { type: Type.NUMBER, description: "Número de sílabas." },
          definition: { type: Type.STRING, description: "Definición muy breve (3-5 palabras)." },
        },
        required: ["word", "syllables"],
      },
    },
    creativeVerse: {
      type: Type.STRING,
      description: "Un verso corto o pareado creativo de estilo libre o rap que incluya la palabra original.",
    },
  },
  required: ["targetWord", "perfectRhymes", "nearRhymes", "creativeVerse"],
};

export const fetchRhymes = async (word: string): Promise<RhymeResult> => {
  try {
    const model = "gemini-2.5-flash"; // Good balance of speed and reasoning for language tasks
    
    const prompt = `
      Actúa como un experto en lengua española, poesía y composición lírica.
      El usuario quiere encontrar rimas para la palabra: "${word}".
      
      1. Proporciona una lista de rimas consonantes (perfectas). Prioriza palabras comunes y útiles para composición musical o poética.
      2. Proporciona una lista de rimas asonantes (imperfectas) interesantes.
      3. Incluye el conteo de sílabas para cada palabra.
      4. Genera un verso corto creativo (2-4 líneas) usando la palabra original para inspirar al usuario.
      
      Asegúrate de que la salida siga estrictamente el esquema JSON proporcionado.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: rhymeSchema,
        temperature: 0.7, // Slightly creative but accurate
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response content from Gemini");
    }

    const data = JSON.parse(text) as RhymeResult;
    return data;

  } catch (error) {
    console.error("Error fetching rhymes:", error);
    throw error;
  }
};