"use client";

import React, { useCallback, useEffect, useState } from "react";
import { createUser, deleteUser, listUsers, updateUser } from "@/lib/api";
import type { User, UserCreateInput, UserUpdateInput } from "@/types/auth";
import { useAuth } from "@/context/AuthContext";
import { UserFormModal } from "./UserFormModal";
import { ConfirmModal } from "./ConfirmModal";

const LIMIT = 10;

export function UserList() {
  const { token } = useAuth();
  const [data, setData] = useState<{ items: User[]; total: number; offset: number; limit: number } | null>(null);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formUser, setFormUser] = useState<User | null | "new">(null);
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchList = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await listUsers({ offset, limit: LIMIT }, token ?? undefined);
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load users");
    } finally {
      setLoading(false);
    }
  }, [offset, token]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  async function handleCreate(body: UserCreateInput) {
    await createUser(body, token ?? undefined);
    setFormUser(null);
    fetchList();
  }

  async function handleUpdate(body: UserUpdateInput) {
    if (typeof formUser !== "object" || !formUser?.id) return;
    await updateUser(formUser.id, body, token ?? undefined);
    setFormUser(null);
    fetchList();
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await deleteUser(deleteTarget.id, token ?? undefined);
      setDeleteTarget(null);
      fetchList();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setDeleteLoading(false);
    }
  }

  const totalPages = data ? Math.ceil(data.total / LIMIT) : 0;

  return (
    <div className="rounded-2xl bg-white/80 p-6 shadow-sm ring-1 ring-[#9acbd0]/40">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-medium text-[#006a71]">Users</h2>
        <button
          type="button"
          onClick={() => setFormUser("new")}
          className="rounded-lg bg-[#48a6a7] px-4 py-2 text-sm font-medium text-white hover:bg-[#006a71]"
        >
          Add user
        </button>
      </div>

      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      {loading ? (
        <p className="py-8 text-center text-[#48a6a7]">Loading…</p>
      ) : !data ? null : data.items.length === 0 ? (
        <p className="py-8 text-center text-[#48a6a7]">No users yet. Add one to get started.</p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#9acbd0] text-[#006a71]">
                  <th className="pb-2 pr-4 font-medium">Username</th>
                  <th className="pb-2 pr-4 font-medium">Phone</th>
                  <th className="pb-2 pr-4 font-medium">Email</th>
                  <th className="pb-2 pr-4 font-medium">Roles</th>
                  <th className="pb-2 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((u) => (
                  <tr key={u.id} className="border-b border-[#9acbd0]/30">
                    <td className="py-3 pr-4 text-[#006a71]">{u.username}</td>
                    <td className="py-3 pr-4 text-[#48a6a7]">{u.phone}</td>
                    <td className="py-3 pr-4 text-[#48a6a7]">{u.email ?? "—"}</td>
                    <td className="py-3 pr-4 text-[#48a6a7]">{u.roles.map((r) => r.name).join(", ") || "—"}</td>
                    <td className="py-3">
                      <button
                        type="button"
                        onClick={() => setFormUser(u)}
                        className="mr-2 text-[#48a6a7] hover:text-[#006a71] hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(u)}
                        className="text-red-500 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="mt-4 flex items-center justify-between text-sm text-[#48a6a7]">
              <span>
                {data.offset + 1}–{Math.min(data.offset + LIMIT, data.total)} of {data.total}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={offset === 0}
                  onClick={() => setOffset((o) => Math.max(0, o - LIMIT))}
                  className="rounded border border-[#9acbd0] bg-white px-3 py-1 text-[#006a71] disabled:opacity-50 hover:bg-[#9acbd0]/20"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={offset + LIMIT >= data.total}
                  onClick={() => setOffset((o) => o + LIMIT)}
                  className="rounded border border-[#9acbd0] bg-white px-3 py-1 text-[#006a71] disabled:opacity-50 hover:bg-[#9acbd0]/20"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {formUser !== null && (
        <UserFormModal
          user={formUser === "new" ? null : formUser}
          onClose={() => setFormUser(null)}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}

      {deleteTarget && (
        <ConfirmModal
          title="Delete user"
          message={`Remove "${deleteTarget.username}"? This cannot be undone.`}
          confirmLabel="Delete"
          danger
          loading={deleteLoading}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
