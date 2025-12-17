import { GoogleGenAI, Type } from "@google/genai";
import { Vessel, Port, Plant, Prediction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Parse unstructured text into structured application data
export const parseLogisticsManifest = async (text: string): Promise<{ vessels: Vessel[], ports: Port[], plants: Plant[] }> => {
  const prompt = `
    You are a logistics data parser. Analyze the following logistics text (manifest, email, or report) and extract structured data.
    
    Rules:
    1. Extract Vessels, Ports, and Plants.
    2. If specific details (like IDs or Coordinates) are missing, infer reasonable defaults based on the location names or context.
    3. Ensure IDs are unique (e.g., v1, p1, pl1).
    4. Return valid JSON matching the schema.
    
    Text to parse:
    "${text}"
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          vessels: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                commodity: { type: Type.STRING },
                eta: { type: Type.STRING, description: "ISO 8601 date string" },
                quantityTons: { type: Type.NUMBER },
                originPort: { type: Type.STRING },
                status: { type: Type.STRING, enum: ['Incoming', 'At Anchorage', 'Berthing', 'Discharging'] }
              },
              required: ["id", "name", "commodity", "eta", "quantityTons", "originPort", "status"]
            }
          },
          ports: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                maxDailyDischarge: { type: Type.NUMBER },
                currentStock: { type: Type.NUMBER },
                maxStock: { type: Type.NUMBER },
                congestionLevel: { type: Type.STRING, enum: ['Low', 'Medium', 'High', 'Critical'] },
                lat: { type: Type.NUMBER },
                lng: { type: Type.NUMBER }
              },
              required: ["id", "name", "maxDailyDischarge", "currentStock", "maxStock", "congestionLevel", "lat", "lng"]
            }
          },
          plants: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                dailyConsumption: { type: Type.NUMBER },
                currentStock: { type: Type.NUMBER },
                minSafetyStock: { type: Type.NUMBER },
                region: { type: Type.STRING },
                lat: { type: Type.NUMBER },
                lng: { type: Type.NUMBER }
              },
              required: ["id", "name", "dailyConsumption", "currentStock", "minSafetyStock", "region", "lat", "lng"]
            }
          }
        }
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text);
  }
  throw new Error("Failed to parse manifest");
};

// Generate risk predictions using AI reasoning
export const generateRiskAssessment = async (vessels: Vessel[], ports: Port[]): Promise<Prediction[]> => {
  const context = JSON.stringify({ vessels, ports });
  
  const prompt = `
    Analyze the following vessels and ports. Predict delays for each vessel-port combination.
    Consider:
    1. Port Congestion Level (High congestion = high delay).
    2. Vessel Origin (Long haul = higher variance).
    3. Cargo Types (Different handling times).
    
    Provide a realistic reasoning for the delay (e.g., "Weather in Atlantic", "Equipment failure at Haldia").
    
    Data: ${context}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            vesselId: { type: Type.STRING },
            portId: { type: Type.STRING },
            predictedDelayHours: { type: Type.NUMBER },
            riskLevel: { type: Type.STRING, enum: ['Low', 'Medium', 'High'] },
            confidence: { type: Type.NUMBER },
            reasoning: { type: Type.STRING }
          },
          required: ["vesselId", "portId", "predictedDelayHours", "riskLevel", "confidence", "reasoning"]
        }
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text);
  }
  return [];
};
