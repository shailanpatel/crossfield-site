"use client";

import { useEffect, useRef } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  label: string;
  side?: "left" | "right";
  className?: string;
  children: React.ReactNode;
}

/**
 * Accessible modal built on the native <dialog>. showModal() provides the focus
 * trap, Escape to close, inert background and focus return to the opener.
 */
export function Dialog({ open, onClose, label, side = "right", className = "", children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className={`panel on-light fixed inset-y-0 h-dvh w-full ${
        side === "right" ? "left-auto right-0 max-w-[440px]" : "from-left left-0 right-auto max-w-[440px]"
      } ${className}`}
    >
      {children}
    </dialog>
  );
}
