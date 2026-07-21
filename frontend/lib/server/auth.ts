import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from './jwt';
import { Users } from './supabase-models';

export async function authenticateRequest(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return {
      user: null,
      error: 'Authentication required',
      status: 401,
    };
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);
    
    const user = await Users.findById(decoded.id);
    if (!user) {
      return {
        user: null,
        error: 'User not found',
        status: 401,
      };
    }

    if (user.status === 'blocked') {
      return {
        user: null,
        error: 'Account is blocked. Contact support',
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
      error: 'Invalid or expired token',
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
