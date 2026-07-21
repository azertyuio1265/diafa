import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { Reservation, Room, Establishment } from '@/lib/server/models';
import { connectDB } from '@/lib/server/db';

// GET /api/reservations - قائمة الحجوزات الخاصة بالمستخدم
export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const auth = await authenticateRequest(req);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const reservations = await Reservation.findAll({
      where: { clientId: (auth.user as any).id },
      include: [
        { model: Room, as: 'room' },
        { model: Establishment, as: 'establishment' },
      ],
    });

    return NextResponse.json(reservations);
  } catch (err: any) {
    return NextResponse.json(
      { message: 'Erreur serveur', error: err.message },
      { status: 500 }
    );
  }
}

// POST /api/reservations - إنشاء حجز جديد
export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const auth = await authenticateRequest(req);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const { roomId, dateDebut, dateFin, nbPersonnes, prixTotal } = await req.json();

    if (!roomId || !dateDebut || !dateFin || !nbPersonnes || !prixTotal) {
      return NextResponse.json(
        { message: 'Champs obligatoires manquants' },
        { status: 400 }
      );
    }

    const room = await Room.findByPk(roomId);
    if (!room) {
      return NextResponse.json(
        { message: 'Chambre introuvable' },
        { status: 404 }
      );
    }

    const reservation = await Reservation.create({
      clientId: (auth.user as any).id,
      roomId,
      establishmentId: (room as any).establishmentId,
      dateDebut,
      dateFin,
      nbPersonnes,
      prixTotal,
      statut: 'pending',
    });

    return NextResponse.json(
      { message: 'Reservation créée avec succès', reservation },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { message: 'Erreur serveur', error: err.message },
      { status: 500 }
    );
  }
}
