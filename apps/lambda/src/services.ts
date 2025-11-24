import { mockDb } from './db';
import type { BattleLog, Kaiju, UserProfile } from './types';

const ownerId = 'user-123';

export async function listKaiju(): Promise<Kaiju[]> {
  return mockDb.listKaiju(ownerId);
}

export async function createKaiju(payload: Partial<Kaiju>): Promise<Kaiju> {
  const item: Kaiju = {
    id: `KAJU#${Date.now()}`,
    ownerId,
    name: payload.name || '未命名',
    element: payload.element || '未設定',
    size: payload.size || '未設定',
    temper: payload.temper || '未設定',
    signatureMove: payload.signatureMove || '未設定',
    lore: payload.lore || 'AI生成ロアは後続ステップ'
  };
  return mockDb.putKaiju(item);
}

export async function deleteKaiju(id: string) {
  return mockDb.deleteKaiju(id);
}

export async function listBattleLogs(): Promise<BattleLog[]> {
  return mockDb.listBattleLogs(ownerId);
}

export async function createBattleLog(payload: { kaijuId: string; opponent: string }): Promise<BattleLog> {
  const log: BattleLog = {
    id: `BATTLE#${Date.now()}`,
    kaijuId: payload.kaijuId,
    opponent: payload.opponent,
    result: Math.random() > 0.5 ? 'win' : 'lose',
    notes: '属性ロジックは後続で実装',
    createdAt: new Date().toISOString()
  };
  return mockDb.putBattleLog({ ...log, ownerId });
}

export async function getProfile(): Promise<UserProfile> {
  return mockDb.getProfile(ownerId);
}

export async function updateProfile(data: Partial<UserProfile>): Promise<UserProfile> {
  return mockDb.updateProfile(ownerId, data);
}
