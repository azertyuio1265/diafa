import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { User } from '@/lib/server/models';
import { generateToken } from '@/lib/server/jwt';
import { connectDB } from '@/lib/server/db';

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { nom, prenom, email, telephone, motDePasse, role } = await req.json();

    if (!nom || !prenom || !email || !motDePasse) {
      return NextResponse.json(
        { message: 'Champs obligatoires manquants' },
        { status: 400 }
      );
    }

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { message: 'Cet email est deja utilise' },
        { status: 409 }
      );
    }

    const finalRole = role === 'owner' ? 'owner' : 'client';
    const hashed = await bcrypt.hash(motDePasse, 10);

    const user = await User.create({
      nom,
      prenom,
      email,
      telephone,
      motDePasse: hashed,
      role: finalRole,
    });

    const token = generateToken(user);

    return NextResponse.json(
      {
        message: 'Inscription reussie',
        token,
        user: {
          id: (user as any).id,
          nom: (user as any).nom,
          prenom: (user as any).prenom,
          email: (user as any).email,
          role: (user as any).role,
        },
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error('[Register Error]', err);
    return NextResponse.json(
      { message: 'Erreur serveur', error: err.message },
      { status: 500 }
    );
  }
}
