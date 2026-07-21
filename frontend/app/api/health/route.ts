import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'diyafa-fullstack',
    timestamp: new Date().toISOString(),
  });
}
