
import { GoogleGenAI, Type } from "@google/genai";
import type { Slide } from '../types';

// FIX: Per coding guidelines, the API key must be read directly from the
// environment variable and assumed to be present.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const slideSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.STRING,
        description: 'The concise title for the slide. Should be engaging and relevant.',
      },
      content: {
        type: Type.ARRAY,
        description: 'An array of strings, where each string is a clear and concise bullet point for the slide body. Aim for 3-5 bullet points per slide.',
        items: {
          type: Type.STRING,
        },
      },
      image_description: {
        type: Type.STRING,
        description: 'A detailed, vivid description for a text-to-image AI model to generate a relevant and visually appealing image for this slide.'
      }
    },
    required: ['title', 'content', 'image_description'],
  },
};

export async function generateSlidesFromText(
    textContent: string, 
    slideCount: number, 
    imagePrompt: string
): Promise<Slide[]> {
  const userImagePrompt = imagePrompt.trim() !== '' 
    ? `The user has requested an overall visual style of: '${imagePrompt}'. Incorporate this style into your descriptions.`
    : 'The user has not specified a visual style, so use a generally professional and clean aesthetic.';

  const prompt = `
    You are an expert at creating engaging and well-structured presentations.
    Analyze the following text and convert it into a series of presentation slides.
    Generate approximately ${slideCount} slides.
    Each slide must have a 'title', 'content' (as an array of bullet points), and an 'image_description'.
    The 'image_description' should be a detailed and creative prompt for a text-to-image AI model. This description should generate an image that visually represents the slide's content.
    ${userImagePrompt}
    Structure the presentation logically with an introduction, main points, and a conclusion.
    The entire output must be a valid JSON array of slide objects, adhering to the provided schema.

    Here is the text to analyze:
    ---
    ${textContent}
    ---
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: slideSchema,
      },
    });

    // FIX: The `text` property on the response can be undefined. Added a check
    // to handle this case and prevent a runtime error on `.trim()`.
    const jsonText = response.text?.trim();
    if (!jsonText) {
      throw new Error("Received an empty response from the AI.");
    }
    const slides = JSON.parse(jsonText) as Slide[];
    return slides;

  } catch (error) {
    console.error("Error generating slides from Gemini:", error);
    throw new Error("Failed to parse content from AI response.");
  }
}
