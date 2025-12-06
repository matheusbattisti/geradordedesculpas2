import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyJWT } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
    try {
        const token = (await cookies()).get('token')?.value;
        const payload = token ? await verifyJWT(token) : null;

        if (!payload) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const excuses = await prisma.excuse.findMany({
            where: { userId: payload.sub as string },
            orderBy: { createdAt: 'desc' },
        });

        return NextResponse.json({ excuses });

    } catch (error) {
        console.error('List Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
