import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, AnalysisResult } from "../types";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export const analyzeProfile = async (profile: UserProfile): Promise<AnalysisResult> => {
  const modelId = "gemini-2.5-flash"; // Excellent balance of speed and reasoning for this task

  const prompt = `
    你是一位富有同理心、洞察力深刻的世界级职业顾问和生活教练。
    分析以下用户资料，帮助他们找到自己的热情和合适的职业道路。

    用户资料:
    - 姓名: ${profile.name}
    - 年龄段: ${profile.ageRange}
    - 兴趣/爱好: ${profile.interests}
    - 自认优势: ${profile.strengths}
    - 劣势/厌恶: ${profile.weaknesses}
    - 核心价值观: ${profile.values}
    - 理想工作环境: ${profile.dreamWorkEnvironment}

    你的目标是识别出他们自己可能看不到的模式。
    要既充满鼓励又切合实际。
    
    请提供一个 JSON 格式的回复，包含以下内容（请确保所有文本内容为中文）：
    1. 一个简短、鼓舞人心的“人格原型”标题（例如“战略共情者”），字段名：personalityArchetype。
    2. 一段温暖的“总结”，解释为什么他们是独一无二的，字段名：summary。
    3. 一个“隐藏天赋”——结合他们的特质，他们可能擅长但未被发现的事情，字段名：hiddenTalent。
    4. 3 个具体的“建议职业”，包含匹配度（0-100）和理由，字段名：suggestedCareers。
    5. “技能雷达”图表的数据，包含确切的 5 个类别：“创造力”、“逻辑/分析”、“社交/共情”、“领导力”、“执行力/毅力”。根据个人资料从 0-100 进行评分，字段名：skillRadar。
    6. 4 个具体的“行动计划”步骤，他们可以立即采取行动，字段名：actionPlan。
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          personalityArchetype: { type: Type.STRING },
          summary: { type: Type.STRING },
          hiddenTalent: { type: Type.STRING },
          suggestedCareers: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                matchScore: { type: Type.INTEGER },
                reasoning: { type: Type.STRING },
              },
              required: ["title", "matchScore", "reasoning"]
            },
          },
          skillRadar: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                value: { type: Type.INTEGER },
              },
              required: ["category", "value"]
            },
          },
          actionPlan: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ["personalityArchetype", "summary", "hiddenTalent", "suggestedCareers", "skillRadar", "actionPlan"],
      },
    },
  });

  if (!response.text) {
    throw new Error("No response received from AI");
  }

  try {
    const data = JSON.parse(response.text) as AnalysisResult;
    return data;
  } catch (error) {
    console.error("Failed to parse JSON", error);
    throw new Error("Failed to process AI response");
  }
};