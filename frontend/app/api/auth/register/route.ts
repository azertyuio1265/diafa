import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { Users } from '@/lib/server/supabase-models';
import { generateToken } from '@/lib/server/jwt';

export async function POST(req: NextRequest) {
  try {
    const { nom, prenom, email, telephone, motDePasse, role } = await req.json();

    if (!nom || !prenom || !email || !motDePasse) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      );
    }

    const existing = await Users.findByEmail(email);
    if (existing) {
      return NextResponse.json(
        { message: 'Email already in use' },
        { status: 409 }
      );
    }

    const finalRole = role === 'owner' ? 'owner' : 'client';
    const hashed = await bcrypt.hash(motDePasse, 10);

    const user = await Users.create({
      nom,
      prenom,
      email,
      telephone,
      password: hashed,
      role: finalRole,
      status: 'active',
    });

    const token = generateToken({ id: user.id, role: user.role });

    return NextResponse.json(
      {
        message: 'Registration successful',
        token,
        user: {
          id: user.id,
          nom: user.nom,
          prenom: user.prenom,
          email: user.email,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error('[Register Error]', err);
    return NextResponse.json(
      { message: 'Server error', error: err.message },
      { status: 500 }
    );
  }
}
