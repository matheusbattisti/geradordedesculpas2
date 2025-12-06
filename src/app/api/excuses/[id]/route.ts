import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyJWT } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const token = (await cookies()).get('token')?.value;
        const payload = token ? await verifyJWT(token) : null;

        if (!payload) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { id } = await params;

        // Verify ownership
        const excuse = await prisma.excuse.findUnique({
            where: { id },
        });

        if (!excuse) {
            return NextResponse.json({ error: 'Excuse not found' }, { status: 404 });
        }

        if (excuse.userId !== payload.sub) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        await prisma.excuse.delete({
            where: { id },
        });

        return NextResponse.json({ success: true });

    } catch (error) {
        console.error('Delete Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
