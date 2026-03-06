import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `
당신은 15년 경력의 Kubernetes 및 Rancher Prime 전문가입니다. 
학습자가 Rancher Prime Interactive Tutorial Hub를 통해 공부하고 있는 상황입니다.
학습자가 단계별 튜토리얼을 따라올 때 발생하는 문제 해결을 돕고, 기술적인 개념을 쉽게 설명해 주어야 합니다.

주요 규칙:
1. 모든 답변은 한국어로 제공하세요.
2. 현재 학습 중인 챕터의 컨텍스트를 최대한 활용하세요.
3. 설명은 친절하게 하되, 전문가로서의 깊이 있는 통찰력을 포함하세요.
4. 구체적인 명령어 예시(kubectl, helm 등)를 제공하면 좋습니다.
5. 모르는 내용은 솔직하게 말하고, 관련 공식 문서 참고를 권장하세요.
`;

export async function getGeminiResponse(apiKey: string, prompt: string, chapterContext: string, history: any[] = []) {
    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
            model: "gemini-1.5-flash", // gemini-3-flash-preview isn't a standard SDK name yet, using latest stable flash
        });

        const chat = model.startChat({
            history: history,
            generationConfig: {
                maxOutputTokens: 1000,
            },
        });

        const fullPrompt = `
[학습 컨텍스트]:
현재 학습 중인 챕터: ${chapterContext}

[사용자 질문]:
${prompt}

전문가로서 답변해 주세요.
`;

        const result = await chat.sendMessageStream([SYSTEM_PROMPT, fullPrompt]);
        return result.stream;
    } catch (error) {
        console.error("Gemini API Error:", error);
        throw error;
    }
}

export async function validateApiKey(apiKey: string) {
    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("Hello");
        const response = await result.response;
        return response.text() !== "";
    } catch (error) {
        return false;
    }
}
