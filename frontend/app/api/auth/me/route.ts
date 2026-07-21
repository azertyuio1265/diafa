import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { connectDB } from '@/lib/server/db';

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const auth = await authenticateRequest(req);
    
    if (auth.error) {
      return NextResponse.json(
        { message: auth.error },
        { status: auth.status }
      );
    }

    const user = auth.user as any;
    return NextResponse.json({
      id: user.id,
      nom: user.nom,
      prenom: user.prenom,
      email: user.email,
      telephone: user.telephone,
      role: user.role,
    });
  } catch (err: any) {
    return NextResponse.json(
      { message: 'Erreur serveur', error: err.message },
      { status: 500 }
    );
  }
}
