import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const doc = searchParams.get('doc');

  if (!doc) {
    return NextResponse.json({ error: 'Missing doc parameter' }, { status: 400 });
  }

  let filename = '';
  if (doc === 'privacy') {
    filename = 'PRIVACY_POLICY.md';
  } else if (doc === 'terms') {
    filename = 'TERMS_AND_CONDITIONS.md';
  } else {
    return NextResponse.json({ error: 'Invalid doc parameter' }, { status: 400 });
  }

  try {
    const filePath = path.join(process.cwd(), filename);
    const content = fs.readFileSync(filePath, 'utf8');
    return new NextResponse(content, {
      headers: {
        'Content-Type': 'text/plain',
      },
    });
  } catch (error) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 });
  }
}
