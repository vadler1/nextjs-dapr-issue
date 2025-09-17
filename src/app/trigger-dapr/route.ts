
import { DaprApi } from '@/src/dapr/dapr-api';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest, context: { params: Promise<{}> }) {

  await DaprApi.invokeBinding();

  return NextResponse.json({ message: 'ok' });
}
