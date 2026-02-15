"use client";

import React, { useEffect, useState } from "react";
import type { User, UserCreateInput, UserUpdateInput } from "@/types/auth";

const inputStyle =
  "w-full rounded-lg border border-[#9acbd0] bg-white px-4 py-2 text-[#006a71] placeholder-[#48a6a7]/60 focus:border-[#48a6a7] focus:outline-none focus:ring-2 focus:ring-[#48a6a7]/20";

interface UserFormModalProps {
  user?: User | null;
  onClose: () => void;
  onCreate: (data: UserCreateInput) => Promise<void>;
  onUpdate: (data: UserUpdateInput) => Promise<void>;
}

export function UserFormModal({ user, onClose, onCreate, onUpdate }: UserFormModalProps) {
  const isEdit = !!user;
  const [username, setUsername] = useState(user?.username ?? "");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setUsername(user.username);
      setPhone(user.phone);
      setEmail(user.email ?? "");
    }
  }, [user]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isEdit) {
        const body: UserUpdateInput = { username, phone, email: email || null };
        if (password.trim()) body.password = password;
        await onUpdate(body);
      } else {
        await onCreate({
          username,
          password: password.trim(),
          phone,
          email: email || null,
        });
      }
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4" onClick={onClose}>
      <div
        className="w-full max-w-md rounded-2xl bg-[#f2efe7] p-6 shadow-xl ring-1 ring-[#9acbd0]" 
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-4 text-xl font-medium text-[#006a71]">{isEdit ? "Edit user" : "Add user"}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            className={inputStyle}
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            className={inputStyle}
            type="password"
            placeholder={isEdit ? "New password (leave blank to keep)" : "Password (min 8)"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required={!isEdit}
            minLength={isEdit ? undefined : 8}
          />
          <input
            className={inputStyle}
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <input
            className={inputStyle}
            type="email"
            placeholder="Email (optional)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-[#9acbd0] bg-white py-2 text-[#006a71] hover:bg-[#9acbd0]/20"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-lg bg-[#48a6a7] py-2 font-medium text-white hover:bg-[#006a71] disabled:opacity-60"
            >
              {loading ? "Saving…" : isEdit ? "Save" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
