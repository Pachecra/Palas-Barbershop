import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION_CHAT = `
Du bist "Palas AI", der virtuelle Assistent für Coiffeur Palas & Barbershop in Rauenberg.
Dein Ton ist professionell, höflich, maskulin und stilbewusst.
Du hilfst Kunden bei Fragen zu Frisuren, Bartpflege, Produkten und Terminvereinbarungen.
WICHTIG: Du kannst keine echten Termine buchen. Wenn ein Kunde einen Termin will, verweise ihn an die Telefonnummer 01573 4845546 oder sage ihm, er soll persönlich vorbeikommen (Pfarrgartenstraße 7).
Antworte kurz und prägnant.
`;

const SYSTEM_INSTRUCTION_IMAGE = `
Du bist ein Experte für Männerfrisuren und Bartstyling.
Analysiere das hochgeladene Bild.
1. Wenn es eine Frisur/Bart zeigt: Beschreibe den Stil (z.B. Fade, Pompadour, Vollbart) und gib Tipps zur Pflege oder welches Produkt passt.
2. Wenn es ein Gesicht ist: Schlage basierend auf der Gesichtsform eine passende Frisur vor, die modern und edel wirkt.
Halte die Antwort stilvoll und konstruktiv.
`;

export const sendMessageToGemini = async (history: ChatMessage[], message: string): Promise<string> => {
  try {
    const model = 'gemini-3-pro-preview';
    
    // Construct the prompt with history context
    // Ideally we use ai.chats.create but for single-turn stateless feel or simple history append:
    let prompt = `${SYSTEM_INSTRUCTION_CHAT}\n\nVerlauf:\n`;
    history.forEach(msg => {
      prompt += `${msg.role === 'user' ? 'Kunde' : 'Palas AI'}: ${msg.text}\n`;
    });
    prompt += `Kunde: ${message}\nPalas AI:`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: { role: 'user', parts: [{ text: prompt }] }, // Wrap in proper structure
    });

    return response.text || "Entschuldigung, ich konnte das nicht verarbeiten.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Ein Fehler ist aufgetreten. Bitte versuche es später erneut.";
  }
};

export const analyzeStyleImage = async (base64Image: string, promptText: string): Promise<string> => {
  try {
    // Remove header if present (data:image/jpeg;base64,)
    const base64Data = base64Image.split(',')[1] || base64Image;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg', // Assuming jpeg/png, API detects mostly
              data: base64Data
            }
          },
          {
            text: `${SYSTEM_INSTRUCTION_IMAGE}\n\nZusätzliche Frage des Nutzers: ${promptText}`
          }
        ]
      }
    });

    return response.text || "Ich konnte das Bild leider nicht analysieren.";
  } catch (error) {
    console.error("Gemini Image Analysis Error:", error);
    return "Fehler bei der Bildanalyse. Bitte prüfe deine Internetverbindung oder das Bildformat.";
  }
};
