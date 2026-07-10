import { OpenAIClient } from "@anvia/openai";

export const openaiClient = new OpenAIClient({
  apiKey: process.env.OPENAI_API_KEY,
  baseUrl: process.env.OPENAI_API_BASE_URL
});

export function getModel(model:string="gpt-5.5"){
    return openaiClient.completionModel(model)
}