import { describe, expect, it } from 'vitest';
import type { APIGatewayProxyEventV2 } from 'aws-lambda';
import { route } from './router';

const baseEvent = {
  version: '2.0',
  routeKey: '$default',
  rawPath: '/api/kaiju',
  rawQueryString: '',
  headers: {},
  requestContext: {
    accountId: 'test',
    apiId: 'test',
    http: { method: 'GET', path: '/api/kaiju', protocol: 'HTTP/1.1', sourceIp: '::1', userAgent: 'vitest' },
    routeKey: '$default',
    requestId: 'test',
    stage: '$default',
    time: '',
    timeEpoch: Date.now()
  },
  isBase64Encoded: false
} as unknown as APIGatewayProxyEventV2;

describe('route', () => {
  it('returns kaiju list', async () => {
    const res = await route(baseEvent);
    expect(res.statusCode).toBe(200);
  });
});
