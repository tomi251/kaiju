import type { APIGatewayProxyEventV2 } from 'aws-lambda';
import {
  createBattleLog,
  createKaiju,
  deleteKaiju,
  getProfile,
  listBattleLogs,
  listKaiju,
  updateProfile
} from './services';
import type { Kaiju } from './types';

function jsonResponse(statusCode: number, data: unknown) {
  return {
    statusCode,
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify(data)
  };
}

function parseBody<T>(body: string | undefined): T | null {
  if (!body) return null;
  try {
    return JSON.parse(body);
  } catch {
    return null;
  }
}

export async function route(event: APIGatewayProxyEventV2) {
  const method = event.requestContext.http.method;
  const path = event.rawPath;

  if (path.startsWith('/api/kaiju')) {
    if (method === 'GET') {
      const list = await listKaiju();
      return jsonResponse(200, { items: list });
    }
    if (method === 'POST') {
      const payload = parseBody<Partial<Kaiju>>(event.body);
      if (!payload?.name) {
        return jsonResponse(400, { error: 'name is required' });
      }
      const created = await createKaiju(payload);
      return jsonResponse(201, created);
    }
    if (method === 'DELETE') {
      const id = path.split('/').pop();
      if (!id) return jsonResponse(400, { error: 'id required' });
      const ok = await deleteKaiju(id);
      if (!ok) return jsonResponse(404, { error: 'not found' });
      return jsonResponse(204, {});
    }
  }

  if (path.startsWith('/api/battle')) {
    if (method === 'GET') {
      const logs = await listBattleLogs();
      return jsonResponse(200, { items: logs });
    }
    if (method === 'POST') {
      const payload = parseBody<{ kaijuId: string; opponentName: string }>(event.body);
      if (!payload?.kaijuId) return jsonResponse(400, { error: 'kaijuId required' });
      const log = await createBattleLog({ kaijuId: payload.kaijuId, opponent: payload.opponentName || 'NPC' });
      return jsonResponse(201, { result: log.result, log });
    }
  }

  if (path.startsWith('/api/profile')) {
    if (method === 'GET') {
      const profile = await getProfile();
      return jsonResponse(200, profile);
    }
    if (method === 'PUT') {
      const payload = parseBody<{ displayName?: string }>(event.body);
      const profile = await updateProfile({ displayName: payload?.displayName });
      return jsonResponse(200, profile);
    }
  }

  return jsonResponse(404, { error: 'Route not found' });
}
