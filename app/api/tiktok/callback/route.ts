import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';

function verifySignature(req: NextRequest, bodyText: string): boolean {
	const secret = process.env.TIKTOK_WEBHOOK_SECRET;
	if (!secret) return true; // allow if not configured yet
	const signatureHeader = req.headers.get('x-tiktok-signature') || '';
	const hmac = crypto.createHmac('sha256', secret).update(bodyText, 'utf8').digest('hex');
	return signatureHeader === hmac;
}

export async function GET() {
	return NextResponse.json({ ok: true });
}

export async function POST(req: NextRequest) {
	const raw = await req.text();
	if (!verifySignature(req, raw)) {
		return NextResponse.json({ ok: false, error: 'invalid signature' }, { status: 401 });
	}
	// Parse after verification to avoid body stream issues
	let payload: unknown = null;
	try {
		payload = raw ? JSON.parse(raw) : null;
	} catch {
		// leave payload as text if not JSON
		payload = raw;
	}

	// TODO: route event types as needed
	return NextResponse.json({ ok: true });
}


