import type {
  RegisterResponse,
  TokenResponse,
  User,
  UserCreateInput,
  UserListResponse,
  UserUpdateInput,
} from "@/types/auth";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

function getHeaders(token?: string | null): HeadersInit {
  const headers: HeadersInit = { "Content-Type": "application/json" };
  if (token) (headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
  return headers;
}

async function handleResponse<T>(res: Response): Promise<T> {
  const text = await res.text();
  if (!res.ok) {
    let detail = res.statusText;
    try {
      const data = text ? JSON.parse(text) : {};
      detail = data.detail ?? (typeof data.detail === "string" ? data.detail : JSON.stringify(data.detail));
    } catch {
      detail = text || detail;
    }
    throw new Error(typeof detail === "string" ? detail : JSON.stringify(detail));
  }
  return text ? (JSON.parse(text) as T) : ({} as T);
}

// ——— Auth ———
export async function register(body: {
  username: string;
  password: string;
  phone: string;
  email?: string | null;
  role: string;
}): Promise<RegisterResponse> {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(body),
  });
  return handleResponse<RegisterResponse>(res);
}

export async function login(body: {
  username?: string;
  password?: string;
  email?: string;
  phone?: string;
  otp_code?: string;
}): Promise<TokenResponse> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(body),
  });
  return handleResponse<TokenResponse>(res);
}

export async function getMe(token: string): Promise<User> {
  const res = await fetch(`${API_BASE}/auth/me`, {
    headers: getHeaders(token),
  });
  return handleResponse<User>(res);
}

// ——— Users CRUD ———
export async function listUsers(params: { offset?: number; limit?: number }, token?: string | null): Promise<UserListResponse> {
  const sp = new URLSearchParams();
  if (params.offset != null) sp.set("offset", String(params.offset));
  if (params.limit != null) sp.set("limit", String(params.limit));
  const res = await fetch(`${API_BASE}/users?${sp}`, { headers: getHeaders(token) });
  return handleResponse<UserListResponse>(res);
}

export async function getUser(userId: number, token?: string | null): Promise<User> {
  const res = await fetch(`${API_BASE}/users/${userId}`, { headers: getHeaders(token) });
  return handleResponse<User>(res);
}

export async function createUser(body: UserCreateInput, token?: string | null): Promise<User> {
  const res = await fetch(`${API_BASE}/users`, {
    method: "POST",
    headers: getHeaders(token),
    body: JSON.stringify(body),
  });
  return handleResponse<User>(res);
}

export async function updateUser(userId: number, body: UserUpdateInput, token?: string | null): Promise<User> {
  const res = await fetch(`${API_BASE}/users/${userId}`, {
    method: "PATCH",
    headers: getHeaders(token),
    body: JSON.stringify(body),
  });
  return handleResponse<User>(res);
}

export async function deleteUser(userId: number, token?: string | null): Promise<void> {
  const res = await fetch(`${API_BASE}/users/${userId}`, {
    method: "DELETE",
    headers: getHeaders(token),
  });
  if (!res.ok) {
    const text = await res.text();
    let detail = res.statusText;
    try {
      const data = text ? JSON.parse(text) : {};
      detail = data.detail ?? text;
    } catch {
      detail = text || detail;
    }
    throw new Error(detail);
  }
}
