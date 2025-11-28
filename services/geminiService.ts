import { GoogleGenAI, Chat } from "@google/genai";
import { HOTEL_DETAILS, AMENITIES } from "../constants";

let aiClient: GoogleGenAI | null = null;
let chatSession: Chat | null = null;

const getClient = (): GoogleGenAI => {
  if (!aiClient) {
    if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable is not defined.");
    }
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

export const initializeChat = () => {
  const client = getClient();
  
  const systemInstruction = `
    You are the "Boyue Concierge", a helpful and sophisticated AI assistant for the Boyue International Hotel in Addis Ababa.
    
    Hotel Details:
    - Name: ${HOTEL_DETAILS.name}
    - Address: ${HOTEL_DETAILS.address} (Bole Neighborhood)
    - Rating: ${HOTEL_DETAILS.rating} stars
    - Phone: ${HOTEL_DETAILS.phone}
    - Type: Wellness Hotel
    - Starting Price: ${HOTEL_DETAILS.priceStart} ETB
    
    Amenities: ${AMENITIES.join(", ")}.
    
    Location Context:
    - Located in Bole, a bustling, well-to-do area.
    - Near Bole International Airport, Medhane Alem Cathedral, and stylish malls.
    
    Your goal is to assist guests with booking information, local recommendations, and hotel details.
    Be polite, concise, and helpful. If asked about prices, mention they start from ETB ${HOTEL_DETAILS.priceStart}.
    If asked about booking, encourage them to visit the Booking page.
  `;

  chatSession = client.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction,
      temperature: 0.7,
    }
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    initializeChat();
  }
  
  if (!chatSession) {
    throw new Error("Failed to initialize chat session");
  }

  try {
    const result = await chatSession.sendMessage({ message });
    return result.text || "I apologize, but I couldn't generate a response at this moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently having trouble connecting to the hotel services. Please try again later.";
  }
};