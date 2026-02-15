"use client";

import React from "react";

interface ConfirmModalProps {
  title: string;
  message: string;
  onConfirm: () => void | Promise<void>;
  onCancel: () => void;
  loading?: boolean;
  confirmLabel?: string;
  danger?: boolean;
}

export function ConfirmModal({
  title,
  message,
  onConfirm,
  onCancel,
  loading = false,
  confirmLabel = "Confirm",
  danger = false,
}: ConfirmModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4" onClick={onCancel}>
      <div
        className="w-full max-w-sm rounded-2xl bg-[#f2efe7] p-6 shadow-xl ring-1 ring-[#9acbd0]"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="mb-2 text-lg font-medium text-[#006a71]">{title}</h3>
        <p className="mb-4 text-sm text-[#48a6a7]">{message}</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-lg border border-[#9acbd0] bg-white py-2 text-[#006a71] hover:bg-[#9acbd0]/20"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`flex-1 rounded-lg py-2 font-medium text-white disabled:opacity-60 ${
              danger ? "bg-red-500 hover:bg-red-600" : "bg-[#48a6a7] hover:bg-[#006a71]"
            }`}
          >
            {loading ? "…" : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
