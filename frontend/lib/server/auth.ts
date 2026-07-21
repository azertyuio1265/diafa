import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from './jwt';
import { User } from './models';

export async function authenticateRequest(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return {
      user: null,
      error: 'Authentification requise',
      status: 401,
    };
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);
    
    const user = await User.findByPk(decoded.id);
    if (!user) {
      return {
        user: null,
        error: 'Utilisateur introuvable',
        status: 401,
      };
    }

    if ((user as any).statut === 'bloque') {
      return {
        user: null,
        error: 'Compte bloque. Contactez le support',
        status: 403,
      };
    }

    return {
      user: user,
      error: null,
      status: 200,
    };
  } catch (err) {
    return {
      user: null,
      error: 'Token invalide ou expire',
      status: 401,
    };
  }
}

export async function requireAuth(req: NextRequest) {
  const auth = await authenticateRequest(req);
  
  if (auth.error) {
    return NextResponse.json(
      { message: auth.error },
      { status: auth.status }
    );
  }

  return auth.user;
}

export async function requireRole(req: NextRequest, roles: string[]) {
  const user = await requireAuth(req);
  
  if (!user || !roles.includes((user as any).role)) {
    return NextResponse.json(
      { message: 'Acces refuse' },
      { status: 403 }
    );
  }

  return user;
}
