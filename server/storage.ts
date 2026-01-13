export interface IStorage {
  // No server-side storage needed for this client-side app
}

export class MemStorage implements IStorage {
  constructor() {}
}

export const storage = new MemStorage();
