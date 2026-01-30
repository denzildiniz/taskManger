import { useState, useRef, useEffect } from "react";
import { MoreHorizontal } from "lucide-react";
import { Task } from "@/types"; // Or types

interface TaskRowProps {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
}

export default function TaskRow({ task, onEdit, onDelete }: TaskRowProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 👉 Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full justify-start sm:justify-between items-start sm:items-center gap-3 sm:gap-0 flex flex-col sm:flex-row py-[10px] px-3 rounded-lg border border-[var(--color-baseGrey)]">
      <div className="text-base font-medium leading-[150%] text-[var(--color-title)]">
        {task.name}
      </div>

      <div className="flex gap-3 items-center">
        <div className="text-sm text-gray-400">{task.hours} hrs</div>

        <span className="rounded-md bg-[var(--color-faintBlue)] text-xs px-[10px] py-[2px] text-[var(--color-primary-bg)]">
          Project Name
        </span>

        <div ref={dropdownRef} className="relative">
          <button onClick={() => setOpen((o) => !o)}>
            <MoreHorizontal className="h-4 w-4 text-[var(--color-placeholder)] hover:text-[var(--color-title)]" />
          </button>

          {/* DROPDOWN */}
          {open && (
            <div className="absolute right-0 top-6 w-32 rounded-md border bg-white shadow-lg py-2 z-10">
              <button
                onClick={() => {
                  setOpen(false);
                  onEdit();
                }}
                className="w-full px-3 py-2 font-normal leading-[150%] text-sm text-gray-700 text-left hover:bg-muted"
              >
                Edit
              </button>

              <button
                onClick={() => {
                  setOpen(false);
                  onDelete();
                }}
                className="w-full px-3 py-2 text-sm font-normal leading-[150%] text-left text-red-600 hover:bg-muted"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
