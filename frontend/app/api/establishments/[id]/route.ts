import { NextRequest, NextResponse } from 'next/server';
import { Establishment, Room, Review } from '@/lib/server/models';
import { connectDB } from '@/lib/server/db';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    const establishment = await Establishment.findOne({
      where: { id: params.id, statutValidation: 'valide' },
      include: [
        { model: Room, as: 'rooms' },
        { model: Review, as: 'reviews' },
      ],
    });

    if (!establishment) {
      return NextResponse.json(
        { message: 'Etablissement introuvable' },
        { status: 404 }
      );
    }

    return NextResponse.json(establishment);
  } catch (err: any) {
    return NextResponse.json(
      { message: 'Erreur serveur', error: err.message },
      { status: 500 }
    );
  }
}
