export interface Role {
  id: number;
  name: string;
}

export interface User {
  id: number;
  username: string;
  phone: string;
  email: string | null;
  created_at: string | null;
  roles: Role[];
}

export interface UserListResponse {
  items: User[];
  total: number;
  offset: number;
  limit: number;
}

export interface UserCreateInput {
  username: string;
  password: string;
  phone: string;
  email?: string | null;
}

export interface UserUpdateInput {
  username?: string;
  phone?: string;
  email?: string | null;
  password?: string;
}

export interface RegisterInput {
  username: string;
  password: string;
  phone: string;
  email?: string | null;
  role: string;
}

export interface RegisterResponse {
  id: number;
  username: string;
  phone: string;
  email: string | null;
  created_at: string | null;
  otp_provisioning_uri: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export interface LoginInput {
  username?: string;
  password?: string;
  email?: string;
  phone?: string;
  otp_code?: string;
}
