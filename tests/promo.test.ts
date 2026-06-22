import { describe, it, expect } from 'vitest';
import { computeTotals } from '../lib/cart';

const sampleCart = [
  { productId: 'p1', quantity: 2, unitPriceCents: 1500 }, // 3000
  { productId: 'p2', quantity: 1, unitPriceCents: 2500 }, // 2500
];

describe('promo computeTotals', () => {
  it('applies a percent discount correctly', () => {
    const totals = computeTotals(sampleCart, { percent: 10 }, 'GB');
    // subtotal 5500, 10% => 550 discount (floor)
    expect(totals.subtotalCents).toBe(5500);
    expect(totals.discountCents).toBe(Math.floor(5500 * 0.1));
    // taxable 4950, tax 20% => 990
    expect(totals.taxCents).toBe(Math.round((5500 - Math.floor(5500 * 0.1)) * 0.2));
    expect(totals.totalCents).toBe(totals.subtotalCents - totals.discountCents + totals.taxCents);
  });

  it('applies an existing promo code correctly', () => {
    const totals = computeTotals(sampleCart, { code: 'WELCOME10' }, 'GB');
    expect(totals.discountCents).toBe(Math.floor(5500 * 0.1));
  });
});
