
import { GoogleGenAI, Modality } from "@google/genai";
import type { ImageData, LightingType, CameraAngle } from '../types';


export const generateProductImage = async (
  productImage: ImageData,
  referenceImage: ImageData,
  lighting: LightingType,
  cameraAngle: CameraAngle
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-2.5-flash-image';

  const prompt = `Regenerate the first image (the product) to perfectly match the style, mood, and atmosphere of the second image (the style reference). Apply "${lighting}" and a "${cameraAngle}" to the product. The main subject from the first image must be the central focus of the new image.`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: productImage.base64,
              mimeType: productImage.mimeType,
            },
          },
          {
            inlineData: {
              data: referenceImage.base64,
              mimeType: referenceImage.mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData?.data) {
        return part.inlineData.data; // This is the base64 string
      }
    }

    throw new Error("No image data was found in the API response.");

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate image. Please check the console for details.");
  }
};
