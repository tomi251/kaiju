type MockTable<T extends { id: string }> = T[];

export class MockDB {
  kaiju: MockTable<any> = [];
  battleLogs: MockTable<any> = [];
  userProfile: any = null;

  async putKaiju(item: any) {
    this.kaiju.push(item);
    return item;
  }

  async listKaiju(ownerId: string) {
    return this.kaiju.filter((k) => k.ownerId === ownerId);
  }

  async deleteKaiju(id: string) {
    const idx = this.kaiju.findIndex((k) => k.id === id);
    if (idx === -1) return false;
    this.kaiju.splice(idx, 1);
    return true;
  }

  async putBattleLog(log: any) {
    this.battleLogs.push(log);
    return log;
  }

  async listBattleLogs(ownerId: string) {
    return this.battleLogs.filter((log) => log.ownerId === ownerId);
  }

  async getProfile(userId: string) {
    if (this.userProfile && this.userProfile.userId === userId) {
      return this.userProfile;
    }
    this.userProfile = {
      userId,
      displayName: 'KaijuMaster',
      role: 'user',
      joinedAt: new Date().toISOString()
    };
    return this.userProfile;
  }

  async updateProfile(userId: string, data: Partial<{ displayName: string }>) {
    const profile = await this.getProfile(userId);
    if (data.displayName) profile.displayName = data.displayName;
    return profile;
  }
}

export const mockDb = new MockDB();
