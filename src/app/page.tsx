"use client";

import { useAuth } from "@/context/AuthContext";
import { LoginForm } from "@/components/LoginForm";
import { RegisterForm } from "@/components/RegisterForm";
import { UserList } from "@/components/UserList";
import { useState } from "react";

export default function Home() {
  const { user, loading, logout } = useAuth();
  const [authTab, setAuthTab] = useState<"login" | "register">("login");

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f2efe7]">
        <p className="text-[#48a6a7]">Loading…</p>
      </div>
    );
  }

  if (user) {
    return (
      <div className="min-h-screen bg-[#f2efe7]">
        <header className="border-b border-[#9acbd0]/50 bg-white/60 px-4 py-4 backdrop-blur-sm">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4">
            <h1 className="text-xl font-semibold text-[#006a71]">User Management</h1>
            <div className="flex items-center gap-3">
              <span className="text-sm text-[#48a6a7]">{user.username}</span>
              <button
                type="button"
                onClick={logout}
                className="rounded-lg border border-[#9acbd0] bg-white px-3 py-1.5 text-sm text-[#006a71] hover:bg-[#9acbd0]/20"
              >
                Sign out
              </button>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-4xl px-4 py-8">
          <UserList />
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f2efe7] px-4 py-8">
      <div className="w-full max-w-md">
        <h1 className="mb-2 text-center text-2xl font-semibold text-[#006a71]">User Management</h1>
        <p className="mb-6 text-center text-sm text-[#48a6a7]">
          Register as a manager to manage users, or sign in if you already have an account.
        </p>
        <div className="rounded-2xl bg-white/80 p-6 shadow-sm ring-1 ring-[#9acbd0]/40">
          <div className="mb-4 flex gap-2 border-b border-[#9acbd0]/40">
            <button
              type="button"
              onClick={() => setAuthTab("login")}
              className={`pb-2 text-sm font-medium ${
                authTab === "login"
                  ? "border-b-2 border-[#48a6a7] text-[#006a71]"
                  : "text-[#48a6a7] hover:text-[#006a71]"
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => setAuthTab("register")}
              className={`pb-2 text-sm font-medium ${
                authTab === "register"
                  ? "border-b-2 border-[#48a6a7] text-[#006a71]"
                  : "text-[#48a6a7] hover:text-[#006a71]"
              }`}
            >
              Register as manager
            </button>
          </div>
          {authTab === "login" ? (
            <LoginForm />
          ) : (
            <RegisterForm onSuccess={() => setAuthTab("login")} />
          )}
        </div>
      </div>
    </div>
  );
}
