import type { Kaiju, BattleLog, UserProfile } from './types';

export const mockKaiju: Kaiju[] = [
  {
    id: 'KAJU#1',
    ownerId: 'user-123',
    name: 'メガドン',
    element: '雷霆',
    size: '超大型',
    temper: '荒ぶる',
    signatureMove: '雷禍の奔流',
    lore: '天を裂く雷鳴とともに現れ、人類の電力網を吸収する。'
  }
];

export const mockProfile: UserProfile = {
  userId: 'user-123',
  displayName: 'KaijuMaster',
  role: 'user',
  joinedAt: new Date().toISOString()
};

export const mockBattleLogs: BattleLog[] = [
  {
    id: 'BATTLE#1',
    kaijuId: 'KAJU#1',
    opponent: 'サンダージャック',
    result: 'win',
    notes: '圧倒的な雷撃で勝利',
    createdAt: new Date().toISOString()
  }
];
