import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const emotions = await prisma.emotion.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
    return NextResponse.json(emotions);
  } catch (error) {
    console.error('Error fetching emotions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch emotions' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { emotion, drink } = await request.json();

    if (!emotion || !drink) {
      return NextResponse.json(
        { error: 'Emotion and drink are required' },
        { status: 400 }
      );
    }

    const newEmotion = await prisma.emotion.create({
      data: {
        text: emotion,
        drink: drink,
      },
    });

    return NextResponse.json(newEmotion, { status: 201 });
  } catch (error) {
    console.error('Error creating emotion:', error);
    return NextResponse.json(
      { error: 'Failed to create emotion' },
      { status: 500 }
    );
  }
}
