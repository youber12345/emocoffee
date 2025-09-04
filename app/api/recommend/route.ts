
import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);

export async function POST(req: NextRequest) {
  const { emotion } = await req.json();

  if (!emotion) {
    return NextResponse.json({ error: 'Emotion is required' }, { status: 400 });
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash"});
    const prompt = `You are a thoughtful barista who recommends the perfect drink based on a customer's feelings and situation.
    Analyze the user's input for both emotion and context (e.g., being sick, tired, celebrating).
    Recommend a single, suitable drink. For example, if the user mentions being sick, suggest a warm, soothing, non-caffeinated option.
    Your response MUST be only the name of the drink. Do not include any other words, explanations, or greetings.
    My emotion is: ${emotion}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const recommendedDrink = response.text().trim();

    // Fallback to a default drink if the model's response is too long or invalid
    if (recommendedDrink.length > 30 || recommendedDrink.includes('\n')) {
      return NextResponse.json({ drink: "americano" });
    }

    return NextResponse.json({ drink: recommendedDrink });

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    return NextResponse.json({ error: 'Failed to get recommendation' }, { status: 500 });
  }
}
