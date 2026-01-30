"use client";

import { useState, useRef, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const userName = session?.user?.name || "";

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="mx-auto max-w-[1440px] p-4 flex items-center justify-between">
        {/* LEFT */}
        <div className="flex items-center gap-8">
          <span className="text-2xl font-semibold leading-[150%] text-[var(--color-title)] cursor-pointer">
            <Link href="/">ticktock</Link>
          </span>

          <span className="text-sm font-medium leading-[150%] text-[var(--color-title)] hidden sm:block">
            Timesheets
          </span>
        </div>

        {/* RIGHT */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 cursor-pointer text-base font-medium leading-[150%] text-[var(--color-placeholder)] hover:text-[var(--color-title)] transition"
          >
            {userName}
            <ChevronDown size={16} />
          </button>

          {/* DROPDOWN */}
          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white border border-[var(--color-muted)] rounded-md shadow-sm overflow-hidden z-50">
              <button
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="w-full cursor-pointer text-left px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
