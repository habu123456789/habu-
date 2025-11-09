
import { GoogleGenAI } from '@google/genai';

const MAX_RETRIES = 3;
const INITIAL_DELAY_MS = 1000;

async function fetchWithExponentialBackoff<T,>(
  apiCall: () => Promise<T>,
  retries: number = MAX_RETRIES,
  delay: number = INITIAL_DELAY_MS
): Promise<T> {
  try {
    return await apiCall();
  } catch (error) {
    if (retries > 0) {
      console.warn(`API call failed. Retrying in ${delay}ms... (${retries} retries left)`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return fetchWithExponentialBackoff(apiCall, retries - 1, delay * 2);
    } else {
      console.error('API call failed after multiple retries.', error);
      throw new Error('Failed to get explanation from AI after several attempts.');
    }
  }
}

export async function getCalculationExplanation(expression: string): Promise<string> {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error('API_KEY environment variable is not set.');
  }
  const ai = new GoogleGenAI({ apiKey });

  const apiCall = async () => {
    // FIX: Use systemInstruction to provide context to the model, which is a better practice.
    const systemInstruction = `You are Habu AI, an expert mathematical explainer. Given the following calculation, provide a concise, real-world context for what it could represent. Explain it simply and in one short paragraph. Do not just state what the calculation is, give it meaning. For example, for "1500 * 0.18", you might say: "This could represent calculating an 18% tip on a $1500 expense, which would be common for a large group dinner or event catering."`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Calculation: "${expression}"`,
        config: {
          systemInstruction,
        }
    });
    
    return response.text;
  };

  return fetchWithExponentialBackoff(apiCall);
}