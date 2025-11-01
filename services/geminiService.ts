import { GoogleGenAI, Type } from "@google/genai";
import { StoryIdea } from '../types';

const API_KEY = process.env.API_KEY;

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateStoryIdeas = async (theme: string): Promise<StoryIdea[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate 3 short, creative story ideas based on the theme: '${theme}'. 
      For each idea, provide a "title" and a one-sentence "prompt" that could be used to generate an image. 
      The ideas should be imaginative and visually descriptive.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: "El título de la historia.",
              },
              prompt: {
                type: Type.STRING,
                description: "Una descripción visual de una frase para generar una imagen.",
              },
            },
            required: ["title", "prompt"],
          },
        },
      },
    });

    const jsonText = response.text.trim();
    if (!jsonText) {
        console.error("Gemini API returned an empty response.");
        return [];
    }
    
    const parsedResponse = JSON.parse(jsonText);
    return parsedResponse as StoryIdea[];

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate story ideas from Gemini API.");
  }
};

export const generateImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '1:1',
      },
    });

    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;
  } catch (error) {
    console.error("Error calling Imagen API:", error);
    throw new Error("Failed to generate image from Imagen API.");
  }
};

async function getBase64FromUrl(url: string): Promise<{ base64: string, mimeType: string }> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch image from ${url}. Status: ${response.status}`);
  }
  const blob = await response.blob();
  const mimeType = blob.type;
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = (reader.result as string).split(',')[1];
      resolve({ base64, mimeType });
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export const generateVideo = async (
  prompt: string,
  imageUrl: string,
  aspectRatio: '16:9' | '9:16'
): Promise<string> => {
  try {
    // Re-initialize AI client to use the latest key from the dialog
    const videoAi = new GoogleGenAI({ apiKey: API_KEY });
    
    const { base64: imageBase64, mimeType } = await getBase64FromUrl(imageUrl);

    let operation = await videoAi.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      image: {
        imageBytes: imageBase64,
        mimeType: mimeType,
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: aspectRatio,
      }
    });

    // Polling logic
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await videoAi.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) {
      throw new Error("Video generation completed but no URI was found.");
    }
    
    const videoResponse = await fetch(`${downloadLink}&key=${API_KEY}`);
    if (!videoResponse.ok) {
        throw new Error(`Failed to download generated video: ${videoResponse.statusText}`);
    }
    const videoBlob = await videoResponse.blob();
    return URL.createObjectURL(videoBlob);

  } catch (error) {
    console.error("Error calling Veo API:", error);
    if (error instanceof Error && error.message.includes("Requested entity was not found.")) {
        throw new Error("API_KEY_INVALID");
    }
    throw new Error("Failed to generate video from Veo API.");
  }
};
