import { describe, expect, it } from 'vitest';
import { handler } from './index';

describe('handler', () => {
  it('returns payload', async () => {
    const response = await handler({} as any);
    expect(response.statusCode).toBe(200);
  });
});
