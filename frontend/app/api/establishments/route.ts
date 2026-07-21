import { NextRequest, NextResponse } from 'next/server';
import { Establishment, Room } from '@/lib/server/models';
import { connectDB } from '@/lib/server/db';

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const ville = searchParams.get('ville');
    const type = searchParams.get('type');

    const where: any = { statutValidation: 'valide', actif: true };
    if (ville) where.ville = ville;
    if (type) where.type = type;

    const establishments = await Establishment.findAll({
      where,
      include: [{ model: Room, as: 'rooms' }],
      order: [['createdAt', 'DESC']],
    });

    return NextResponse.json(establishments);
  } catch (err: any) {
    return NextResponse.json(
      { message: 'Erreur serveur', error: err.message },
      { status: 500 }
    );
  }
}
