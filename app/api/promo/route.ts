import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { cartItemSchema, computeTotals } from '@/lib/cart';

const BodySchema = z.object({
  cart: z.array(cartItemSchema),
  // either a direct percent (0-100) or a promo `code` handled by existing logic
  percent: z.number().int().min(0).max(100).optional(),
  code: z.string().min(1).optional(),
  region: z.string().min(2).optional().default('GB'),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = BodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'invalid_body' }, { status: 400 });
  }

  const { cart, percent, code, region } = parsed.data;

  const totals = computeTotals(cart, { percent: percent ?? null, code: code ?? null }, region);

  return NextResponse.json(totals);
}
