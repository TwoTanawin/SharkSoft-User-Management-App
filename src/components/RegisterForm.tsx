"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";

const formStyle =
  "w-full rounded-lg border border-[#9acbd0] bg-white px-4 py-2.5 text-[#006a71] placeholder-[#48a6a7]/60 focus:border-[#48a6a7] focus:outline-none focus:ring-2 focus:ring-[#48a6a7]/20";

export function RegisterForm({ onSuccess }: { onSuccess?: () => void }) {
  const { register } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [otpUri, setOtpUri] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { otp_provisioning_uri } = await register(username, password, phone, email || undefined);
      setOtpUri(otp_provisioning_uri);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  if (otpUri) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#9acbd0]/40">
        <h3 className="mb-2 text-lg font-medium text-[#006a71]">Almost there</h3>
        <p className="mb-4 text-sm text-[#48a6a7]">
          Register as manager succeeded. Scan the QR code in your authenticator app, or use the link below. Then sign in with your username and password.
        </p>
        <a
          href={otpUri}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-4 block break-all text-sm text-[#48a6a7] underline"
        >
          {otpUri}
        </a>
        <button
          type="button"
          onClick={() => {
            setOtpUri("");
            onSuccess?.();
          }}
          className="rounded-lg bg-[#48a6a7] px-4 py-2 text-white hover:bg-[#006a71]"
        >
          Go to sign in
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input
        className={formStyle}
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        className={formStyle}
        type="password"
        placeholder="Password (min 8 characters)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        minLength={8}
      />
      <input
        className={formStyle}
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />
      <input
        className={formStyle}
        type="email"
        placeholder="Email (optional)"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-[#48a6a7] py-2.5 font-medium text-white hover:bg-[#006a71] disabled:opacity-60"
      >
        {loading ? "Registering…" : "Register as manager"}
      </button>
    </form>
  );
}
