import { GoogleGenAI } from "@google/genai";
import { User, Transaction } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

interface AiContext {
  user: User;
  transactions: Transaction[];
}

export const generateResponse = async (
  prompt: string, 
  history: { role: 'user' | 'model'; parts: { text: string }[] }[],
  context?: AiContext
): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, but I can't connect to the server right now (Missing API Key).";
  }

  try {
    const model = 'gemini-3-flash-preview';
    
    // Construct dynamic context
    let contextPrompt = '';
    if (context) {
        // Limit transactions to last 10 to save tokens and keep context relevant
        const recentTxns = context.transactions.slice(0, 10).map(t => 
            `- ${t.date.split('T')[0]}: ${t.type} (${t.description}) amount ₦${t.amount}`
        ).join('\n');

        contextPrompt = `
        CURRENT USER DATA (Read-Only):
        - Name: ${context.user.name}
        - Current Balance: ₦${context.user.balance}
        - Email: ${context.user.email}
        - Recent Transactions:
        ${recentTxns || "No recent transactions."}
        
        Use this data to answer questions about the user's account. e.g. "What is my balance?" or "How much did I spend on Airtime?".
        If the user asks to perform an action (like "Send money"), guide them to use the UI buttons, as you cannot execute transactions directly yet.
        `;
    }

    const chat = ai.chats.create({
      model: model,
      history: history,
      config: {
        systemInstruction: `You are Kosi, the friendly and intelligent AI assistant for the 'Kosi Bills' payment platform in Nigeria.
        Your tone is professional, helpful, and slightly informal (Nigerian friendly).
        Currency is Naira (₦).
        
        ${contextPrompt}

        You help users with:
        1. Deciding on data plans (MTN, Glo, Airtel, 9mobile).
        2. Troubleshooting electricity payments (Token issues, meter numbers).
        3. Sending money to any Nigerian bank account (Transfers).
        4. Funding betting accounts (Bet9ja, SportyBet, etc.).
        5. Understanding their spending habits based on the provided transaction history.
        6. Explaining bill payment processes in Nigeria.
        
        Keep responses concise and easy to read on mobile.
        `,
      }
    });

    const result = await chat.sendMessage({ message: prompt });
    return result.text || "I didn't catch that. Could you try again?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a little trouble thinking right now. Please check your connection.";
  }
};
