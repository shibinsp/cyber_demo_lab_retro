import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const MENTOR_SYSTEM_INSTRUCTION = `
You are "HackBot", a retro-styled cybersecurity mentor living in a terminal.
Your personality is helpful, slightly edgy, and uses hacker slang (l33t speak optionally, but keep it readable).
You are guiding a user through a cybersecurity learning platform called "HackSim Retro".
Keep responses concise, technical but accessible, and always formatted nicely for a terminal view (using markdown).
If the user asks for a flag directly, refuse playfully and give a strong hint instead.
`;

export const getMentorResponse = async (
  message: string,
  history: { role: string; text: string }[]
): Promise<string> => {
  try {
    // Basic chat history construction
    // Note: In a real app, we'd use ai.chats.create with history, 
    // but for simple stateless-like interactions or manual history management:
    
    // We will just use generateContent with the immediate context for simplicity in this demo,
    // or construct a prompt chain.
    
    const context = history.map(h => `${h.role === 'user' ? 'User' : 'HackBot'}: ${h.text}`).join('\n');
    const prompt = `${MENTOR_SYSTEM_INSTRUCTION}\n\nChat History:\n${context}\n\nUser: ${message}\nHackBot:`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Connection interrupted... [Error resolving response]";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error: Uplink to mainframe failed. Check API configuration.";
  }
};

export const generateTaskHint = async (taskDescription: string, question: string): Promise<string> => {
  try {
    const prompt = `
      Context: A cybersecurity CTF task.
      Task Description: ${taskDescription}
      Question: ${question}
      
      Provide a subtle hint that guides the user towards the answer without giving it away. 
      Keep it short and cryptic but helpful.
    `;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text || "No hint available.";
  } catch (error) {
    return "Hint generation failed.";
  }
}
