import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyJWT } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
    try {
        const token = (await cookies()).get('token')?.value;
        const payload = token ? await verifyJWT(token) : null;

        if (!payload) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { situation } = await req.json();

        if (!situation) {
            return NextResponse.json({ error: 'Situation is required' }, { status: 400 });
        }

        if (!process.env.OPENAI_API_KEY) {
            // Fallback for development if no key is present
            return NextResponse.json({
                error: 'OpenAI API Key not configured. Please add OPENAI_API_KEY to .env'
            }, { status: 500 });
        }

        // Call OpenAI
        const completion = await openai.chat.completions.create({
            messages: [
                { role: "system", content: "Você é um assistente especializado em criar desculpas criativas, convincentes e levemente cômicas em português do Brasil. Seja direto e dê apenas a desculpa." },
                { role: "user", content: `Gere uma desculpa para: ${situation}` }
            ],
            model: "gpt-4o-mini",
        });

        const excuseText = completion.choices[0].message.content || "Desculpe, não consegui pensar em nada agora.";

        // Save to DB
        const savedExcuse = await prisma.excuse.create({
            data: {
                text: excuseText,
                situation: situation,
                userId: payload.sub as string,
                category: 'AI Generated'
            }
        });

        return NextResponse.json({ excuse: savedExcuse });

    } catch (error) {
        console.error('Generate Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
