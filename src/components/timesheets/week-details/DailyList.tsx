import { Plus } from "lucide-react";
import TaskRow from "./TaskRow";
import { DayEntry, Task } from "@/types";

interface DailyListProps {
  days: DayEntry[];
  onEditTask: (date: string, index: number, task: Task) => void;
  onDeleteTask: (date: string, index: number) => void;
  onAddTask: (date: string) => void;
}

export default function DailyList({
  days,
  onEditTask,
  onDeleteTask,
  onAddTask,
}: DailyListProps) {
  return (
    <div className="mt-8 space-y-2">
      {days.map((day) => (
        <div
          key={day.date}
          className="grid grid-cols-1 sm:grid-cols-[90px_1fr] gap-4 py-4"
        >
          {/* Date */}
          <div className="pt-2">
            <span className="text-sm text-[var(--color-title)] text-lg font-semibold leading-[150%] font-medium">
              {new Date(day.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>

          {/* Tasks */}
          <div className="space-y-2">
            {day.tasks.map((task, index) => (
              <TaskRow
                key={index}
                task={task}
                onEdit={() => onEditTask(day.date, index, task)}
                onDelete={() => onDeleteTask(day.date, index)}
              />
            ))}

            {/* Add task */}
            <button
              onClick={() => onAddTask(day.date)}
              className="flex w-full items-center cursor-pointer justify-center gap-2 rounded-lg border-1 border-dashed border-[var(--color-muted)] text-[var(--color-placeholder)] py-[10px] text-base font-medium leading-[150%] transition-all duration-75 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-faintBlue)]"
            >
              <Plus className="h-4 w-4" />
              Add new task
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
