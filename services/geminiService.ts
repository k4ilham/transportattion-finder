
import { GoogleGenAI } from "@google/genai";
import { GroundingChunk } from '../types';

if (!process.env.API_KEY) {
  // This is a placeholder for environments where API_KEY might not be set.
  // The execution environment is expected to have this variable.
  console.warn("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

interface GeminiResponse {
  text: string;
  sources: GroundingChunk[];
}

export const findStations = async (
  query: string,
  location: { latitude: number; longitude: number } | null
): Promise<GeminiResponse> => {
  try {
    const model = ai.models;
    const response = await model.generateContent({
      model: "gemini-2.5-flash",
      contents: `Kamu adalah asisten ahli transportasi publik di area Jabodetabek. Berdasarkan lokasi pengguna saat ini dan permintaan mereka, berikan informasi yang akurat dan ringkas tentang lokasi stasiun atau halte yang mereka cari. Jawaban harus dalam format markdown yang mudah dibaca. Permintaan pengguna: "${query}"`,
      config: {
        tools: [{ googleMaps: {} }],
      },
      toolConfig: location ? {
        retrievalConfig: {
          latLng: {
            latitude: location.latitude,
            longitude: location.longitude,
          },
        },
      } : undefined,
    });
    
    const text = response.text;
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    // Filter out any sources that are not from Google Maps
    const mapSources = sources.filter(source => source.maps && source.maps.uri && source.maps.title);

    if (!text && mapSources.length === 0) {
      throw new Error("Tidak ada hasil yang ditemukan. Coba permintaan yang berbeda.");
    }

    return { text, sources: mapSources };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Gagal terhubung ke layanan AI: ${error.message}`);
    }
    throw new Error("Terjadi kesalahan yang tidak diketahui saat memanggil layanan AI.");
  }
};
