import { NextRequest, NextResponse } from 'next/server';
import { Establishments } from '@/lib/server/supabase-models';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const city = searchParams.get('city');
    const type = searchParams.get('type');

    const filters: any = {};
    if (city) filters.city = city;
    if (type) filters.type = type;

    const establishments = await Establishments.findAll(filters);

    return NextResponse.json(establishments);
  } catch (err: any) {
    return NextResponse.json(
      { message: 'Server error', error: err.message },
      { status: 500 }
    );
  }
}
