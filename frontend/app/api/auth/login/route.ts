import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { User } from '@/lib/server/models';
import { generateToken } from '@/lib/server/jwt';
import { connectDB } from '@/lib/server/db';

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { email, motDePasse } = await req.json();

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return NextResponse.json(
        { message: 'Email ou mot de passe incorrect' },
        { status: 401 }
      );
    }

    const match = await bcrypt.compare(motDePasse, (user as any).motDePasse);
    if (!match) {
      return NextResponse.json(
        { message: 'Email ou mot de passe incorrect' },
        { status: 401 }
      );
    }

    if ((user as any).statut === 'bloque') {
      return NextResponse.json(
        { message: 'Compte bloque. Contactez le support' },
        { status: 403 }
      );
    }

    const token = generateToken(user);

    return NextResponse.json(
      {
        message: 'Connexion reussie',
        token,
        user: {
          id: (user as any).id,
          nom: (user as any).nom,
          prenom: (user as any).prenom,
          email: (user as any).email,
          role: (user as any).role,
        },
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error('[Login Error]', err);
    return NextResponse.json(
      { message: 'Erreur serveur', error: err.message },
      { status: 500 }
    );
  }
}
