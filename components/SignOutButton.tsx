"use client";

import { useRouter } from "next/navigation";
import { clearSession } from "@/lib/session";

export function SignOutButton({ className = "" }: { className?: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        clearSession();
        router.push("/");
        router.refresh();
      }}
    >
      Log out
    </button>
  );
}
