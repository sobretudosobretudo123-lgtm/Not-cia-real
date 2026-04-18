import { GoogleGenAI, Type } from "@google/genai";
import { NewsArticle, Category } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateOriginalImage(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `Create a realistic, documentary-style news photograph about: ${prompt}. High resolution, authentic colors, professional journalism style.` }],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Error generating original image:", error);
  }
  return `https://picsum.photos/seed/${encodeURIComponent(prompt)}/800/450`;
}

export async function fetchNews(category: Category): Promise<NewsArticle[]> {
  const prompt = `Utilize a ferramenta de busca do Google para encontrar as 6 notícias mais recentes e relevantes de hoje sobre a categoria "${category}" no Brasil e no mundo.
  Com base nos resultados da busca, gere uma lista de notícias para o portal "Notícia Real".
  
  Para cada notícia, extraia: título real, descrição baseada no fato, a fonte real, a data correta e a URL real da notícia.
  Também forneça uma descrição detalhada em inglês para gerar uma imagem fotográfica realista que ilustre essa notícia.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [
          { googleSearch: {} }
        ],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              source: { type: Type.STRING },
              publishedAt: { type: Type.STRING },
              url: { type: Type.STRING },
              imagePrompt: { type: Type.STRING },
            },
            required: ["title", "description", "source", "publishedAt", "url", "imagePrompt"],
          },
        },
      },
    });

    const rawData = JSON.parse(response.text || "[]");
    
    // Process news and generate images in parallel
    const newsArticles = await Promise.all(rawData.map(async (item: any, index: number) => {
      const imageUrl = await generateOriginalImage(item.imagePrompt);
      
      return {
        id: `${category}-${index}-${Date.now()}`,
        title: item.title,
        description: item.description,
        source: item.source,
        publishedAt: item.publishedAt || new Date().toISOString(),
        url: item.url,
        category: category,
        imageUrl: imageUrl,
      };
    }));

    return newsArticles;
  } catch (error) {
    console.error("Error fetching news with Google Search:", error);
    return [];
  }
}
