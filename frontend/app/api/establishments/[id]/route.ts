import { NextRequest, NextResponse } from 'next/server';
import { Establishments, Rooms } from '@/lib/server/supabase-models';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const establishment = await Establishments.findById(params.id);

    if (!establishment) {
      return NextResponse.json(
        { message: 'Establishment not found' },
        { status: 404 }
      );
    }

    const rooms = await Rooms.findByEstablishment(params.id);
    
    return NextResponse.json({
      ...establishment,
      rooms,
    });
  } catch (err: any) {
    return NextResponse.json(
      { message: 'Server error', error: err.message },
      { status: 500 }
    );
  }
}
