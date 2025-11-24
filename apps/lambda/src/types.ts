export type Kaiju = {
  id: string;
  ownerId: string;
  name: string;
  element: string;
  size: string;
  temper: string;
  signatureMove: string;
  lore: string;
};

export type BattleLog = {
  id: string;
  kaijuId: string;
  opponent: string;
  result: 'win' | 'lose' | 'draw';
  notes?: string;
  createdAt: string;
};

export type UserProfile = {
  userId: string;
  displayName: string;
  role: 'user' | 'admin';
  joinedAt: string;
};
