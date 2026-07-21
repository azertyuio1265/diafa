import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { Users } from '@/lib/server/supabase-models';
import { generateToken } from '@/lib/server/jwt';

export async function POST(req: NextRequest) {
  try {
    const { email, motDePasse } = await req.json();

    const user = await Users.findByEmail(email);
    if (!user) {
      return NextResponse.json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const match = await bcrypt.compare(motDePasse, user.password);
    if (!match) {
      return NextResponse.json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    if (user.status === 'blocked') {
      return NextResponse.json(
        { message: 'Account is blocked. Contact support' },
        { status: 403 }
      );
    }

    const token = generateToken({ id: user.id, role: user.role });

    return NextResponse.json(
      {
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          nom: user.nom,
          prenom: user.prenom,
          email: user.email,
          role: user.role,
        },
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error('[Login Error]', err);
    return NextResponse.json(
      { message: 'Server error', error: err.message },
      { status: 500 }
    );
  }
}
