import { orderTotal } from './order';

describe('orderTotal', () => {
  it('calculates total cost as price multiplied by quantity', () => {
    expect(orderTotal(100, 3)).toBe(300);
  });

  it('returns 0 when quantity is 0', () => {
    expect(orderTotal(250, 0)).toBe(0);
  });
});
