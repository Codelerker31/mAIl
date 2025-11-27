
import { GoogleGenAI, Type } from "@google/genai";
import { EmailData, UserSettings, AIAnalysis } from '../types';

export const analyzeEmailsWithGemini = async (
  emails: EmailData[],
  settings: UserSettings
): Promise<AIAnalysis[]> => {
  // Safety check for process.env in browser environments
  const apiKey = typeof process !== 'undefined' && process.env ? process.env.API_KEY : undefined;

  if (!apiKey) {
    console.error("API Key not found");
    return [];
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    // Construct Context based on Pro/Free status
    const rules = settings.priorityRules;
    let prioritizationContext = '';

    if (settings.isPro) {
      prioritizationContext = `
        PRIORITY SCORING INSTRUCTIONS (Scale 1-10) [PRO USER]:
        - Weight for Known Senders: ${rules.senderWeight}/10
        - Weight for Business Context: ${rules.contextWeight}/10
        - Weight for Urgent/Time-Sensitive language: ${rules.urgencyWeight}/10
        - Weight for having Attachments: ${rules.attachmentWeight}/10
        - Preferred Domain Type: ${rules.preferredDomainType}
        
        IMPORTANT SENDERS LIST: ${settings.importantSenders.join(', ')}
        IMPORTANT KEYWORDS: ${settings.importantKeywords.join(', ')}

        When calculating importance:
        1. If the sender is in the Important Senders list, boost score significantly.
        2. If keywords match, boost score based on urgency weight.
        3. If the user prefers "Corporate" emails, prioritize professional domains over public ones like gmail/yahoo.
        
        If the email is deemed Important (Score > 7) but does NOT strictly match a rule (it's an AI intuition based on content), add a short 'funMessage' (e.g. "My circuits are tingling on this one!").
      `;
    } else {
      prioritizationContext = `
        PRIORITY SCORING INSTRUCTIONS [FREE USER]:
        - Use general professional judgement to determine importance.
        - Ignore specific user weights, assume a balanced standard scoring.
        - Do not generate custom 'funMessages' based on rules, keep it standard.
      `;
    }

    // Prepare the email content for the model
    const emailInputs = emails.map(e => ({
      id: e.id,
      from: `${e.senderName} <${e.senderEmail}>`,
      subject: e.subject,
      body: e.body,
      hasAttachment: e.hasAttachment
    }));

    const prompt = `
      You are mAIl, an intelligent email assistant.
      
      ${prioritizationContext}
      
      Analyze the following list of emails.
      
      For each email:
      1. Provide a "The Gist" (one-line summary, max 15 words).
      2. Provide "Reply Intel" (short advice on how to reply).
      3. Determine importance (boolean) and an Importance Score (1-10).
      4. Provide the reason for importance.
      
      Return JSON.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: JSON.stringify(emailInputs) + "\n" + prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              emailId: { type: Type.STRING },
              summary: { type: Type.STRING, description: "The Gist of the email" },
              replyTidbit: { type: Type.STRING, description: "Reply Intel/Advice" },
              isImportant: { type: Type.BOOLEAN },
              importanceReason: { type: Type.STRING },
              funMessage: { type: Type.STRING, nullable: true },
              score: { type: Type.NUMBER }
            },
            required: ["emailId", "summary", "replyTidbit", "isImportant", "score"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text) as AIAnalysis[];

  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    return [];
  }
};
