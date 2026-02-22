// ─── Address ────────────────────────────────────────────────────────────────
export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Address {
  address: string;
  city: string;
  state: string;
  stateCode: string;
  postalCode: string;
  coordinates: Coordinates;
  country: string;
}

// ─── Hair ───────────────────────────────────────────────────────────────────
export interface Hair {
  color: string;
  type: string;
}

// ─── Bank ───────────────────────────────────────────────────────────────────
export interface Bank {
  cardExpire: string;
  cardNumber: string;
  cardType: string;
  currency: string;
  iban: string;
}

// ─── Company ────────────────────────────────────────────────────────────────
export interface Company {
  department: string;
  name: string;
  title: string;
  address: Address;
}

// ─── Crypto ─────────────────────────────────────────────────────────────────
export interface Crypto {
  coin: string;
  wallet: string;
  network: string;
}

// ─── User ───────────────────────────────────────────────────────────────────
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  birthDate: string;
  image: string;
  bloodGroup: string;
  height: number;
  weight: number;
  eyeColor: string;
  hair: Hair;
  ip: string;
  address: Address;
  macAddress: string;
  university: string;
  bank: Bank;
  company: Company;
  ein: string;
  ssn: string;
  userAgent: string;
  crypto: Crypto;
  role: string;
}

// ─── API Response ────────────────────────────────────────────────────────────
export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

// ─── Filter Options ──────────────────────────────────────────────────────────
export type GenderFilter = 'all' | 'male' | 'female';

export interface FilterState {
  search: string;
  gender: GenderFilter;
  sortBy: 'name' | 'age' | 'none';
  sortOrder: 'asc' | 'desc';
}

// ─── Viewed Profile ──────────────────────────────────────────────────────────
export interface ViewedProfile {
  id: number;
  firstName: string;
  lastName: string;
  image: string;
  company: {
    title: string;
    name: string;
  };
  viewedAt: Date;
}
