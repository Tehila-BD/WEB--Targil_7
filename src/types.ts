// src/types.ts

export interface User {
  id?: string | number;
  username: string | null;
  email?: string;
  password?: string;
  isAdmin?: boolean;
  isBlocked?: boolean;
}