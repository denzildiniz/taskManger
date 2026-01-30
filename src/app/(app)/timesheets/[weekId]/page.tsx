"use client";

import { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import {
  Plus,
  MoreVertical,
  Pencil,
  Trash2,
  X,
  Minus,
  Info,
  MoreHorizontal,
} from "lucide-react";
import Image from "next/image";
import { ProgressRange } from "@/components/ProgressRange";

// ================= TYPES =================

interface Task {
  name: string;
  hours: number;
}

interface DayEntry {
  date: string;
  tasks: Task[];
}

interface Week {
  weekId: number;
  range: string;
  days: DayEntry[];
  totalHours: number;
  status: string;
}

function generateWeekDays(range: string) {
  // Example: "15 - 19 December, 2025"

  const [startPart, endPartWithYear] = range.split("-");
  const startDay = Number(startPart.trim());
  const [endDayStr, monthStr, yearStr] = endPartWithYear
    .replace(",", "")
    .trim()
    .split(" ");

  const endDay = Number(endDayStr);
  const month = monthStr;
  const year = Number(yearStr);

  const startDate = new Date(`${month} ${startDay}, ${year}`);
  const endDate = new Date(`${month} ${endDay}, ${year}`);

  const days: DayEntry[] = [];

  let current = new Date(startDate);

  while (current <= endDate) {
    const day = current.getDay(); // 0 Sun, 6 Sat

    // Only Mon–Fri
    if (day !== 0 && day !== 6) {
      days.push({
        date: current.toISOString().split("T")[0],
        tasks: [],
      });
    }

    current.setDate(current.getDate() + 1);
  }

  return days;
}

// ================= PAGE =================

export default function WeekDetailsPage() {
  const params = useParams();
  const weekId = params.weekId;

  const [week, setWeek] = useState<Week | null>(null);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<{
    date: string;
    index: number;
  } | null>(null);

  const [form, setForm] = useState({
    project: "",
    type: "",
    description: "",
    hours: 0,
  });

  const [errors, setErrors] = useState<any>({});

  // ================= FETCH =================

  const fetchWeek = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/timesheets/week/${weekId}`);
      if (!res.ok) {
        setWeek(null);
        return;
      }
      const data = await res.json();
      if (!data.days || data.days.length === 0) {
        data.days = generateWeekDays(data.range);
      }

      setWeek(data);
    } catch (err) {
      console.error(err);
      setWeek(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (weekId) fetchWeek();
  }, [weekId]);

  // ================= CREATE =================

  const addTask = async (date: string) => {
    await fetch(`/api/timesheets/week/${weekId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date,
        name: form.description,
        hours: form.hours,
      }),
    });

    fetchWeek();
  };

  // ================= UPDATE =================

  const updateTask = async (
    date: string,
    index: number,
    name: string,
    hours: number,
  ) => {
    await fetch(`/api/timesheets/week/${weekId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date,
        taskIndex: index,
        name,
        hours,
      }),
    });

    fetchWeek();
  };

  // ================= DELETE =================

  const deleteTask = async (date: string, index: number) => {
    await fetch(`/api/timesheets/week/${weekId}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date,
        taskIndex: index,
      }),
    });

    fetchWeek();
  };

  // ================= STATES =================

  if (loading) return <p className="p-6 text-center">Loading...</p>;
  if (!week) return <p className="p-6 text-center">No data found</p>;

  const targetHours = 40;
  const progress = Math.min((week.totalHours / targetHours) * 100, 100);

  // ================= UI =================

  return (
    <main className="min-h-screen max-w-[1280px] rounded-md bg-white px-4 mx-auto shadow-[0px_1px_2px_-1px_#0000001A,0px_1px_3px_0px_#0000001A]">
      <div className="mx-auto px-2 py-4 ">
        {/* ===== HEADER ===== */}

        <div className="flex items-start md:items-end justify-between flex-col md:flex-row gap-5 md:gap-0">
          <div>
            <h1 className="text-2xl font-bold text-[var(--color-title)] leading-[24px] font-semibold">
              This week’s timesheet
            </h1>
          </div>

          <ProgressRange current={week.totalHours} total={targetHours} />
        </div>

        <div className="mt-6 text-sm leading-[150%] font-normal text-[var(--color-placeholder)]">
          {week?.range}
        </div>

        {/* ===== DAYS ===== */}

        <div className="mt-8 space-y-2">
          {week.days.map((day) => (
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
                    onEdit={() => {
                      setSelectedDate(day.date);
                      setEditingTask({ date: day.date, index });

                      setForm({
                        project: "", // if you later store project
                        type: "",
                        description: task.name,
                        hours: task.hours,
                      });

                      setShowModal(true);
                    }}
                    onDelete={() => deleteTask(day.date, index)}
                  />
                ))}

                {/* Add task */}

                <button
                  onClick={() => {
                    setSelectedDate(day.date);
                    setShowModal(true);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border-1 border-dashed border-[var(--color-muted)] text-[var(--color-placeholder)] py-[10px] text-base font-medium leading-[150%] transition-all duration-75 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-faintBlue)]"
                >
                  <Plus className="h-4 w-4" />
                  Add new task
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {showModal && (
        <AddTaskModal
          form={form}
          setForm={setForm}
          errors={errors}
          editingTask={editingTask}
          onClose={() => {
            setShowModal(false);
            setErrors({});
            setEditingTask(null);
          }}
          onSubmit={async () => {
            const newErrors: any = {};

            if (!form.project) newErrors.project = "Project required";
            if (!form.type) newErrors.type = "Type required";
            if (!form.description)
              newErrors.description = "Description required";
            if (!form.hours || form.hours <= 0)
              newErrors.hours = "Hours must be greater than 0";

            if (Object.keys(newErrors).length) {
              setErrors(newErrors);
              return;
            }

            if (editingTask) {
              await updateTask(
                editingTask.date,
                editingTask.index,
                form.description,
                form.hours,
              );
            } else {
              await addTask(selectedDate!);
            }

            setForm({
              project: "",
              type: "",
              description: "",
              hours: 0,
            });

            setShowModal(false);
          }}
        />
      )}
    </main>
  );
}

// ================= TASK ROW =================
function TaskRow({
  task,
  onEdit,
  onDelete,
}: {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
}) {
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

function AddTaskModal({
  form,
  setForm,
  errors,
  editingTask,
  onClose,
  onSubmit,
}: any) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white w-full max-w-[646px] mx-4 rounded-lg border border-border shadow-lg">
        {/* ===== HEADER ===== */}
        <div className="flex items-center justify-between p-5 border-b border-[var(--color-baseGrey)]">
          <h2 className="text-lg font-semibold leading-[150%] text-[var(--color-title)]">
            {editingTask ? "Edit Task Entry" : "Add New Entry"}
          </h2>

          <button
            onClick={onClose}
            className="text-[var(--color-placeholder)] hover:text-[var(--color-placeholder)]/70 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* ===== CONTENT ===== */}
        <div className="px-6 pb-6 space-y-5 mt-5 customModalBody">
          {/* Project */}
          <div className="space-y-2 max-w-[364px]">
            <label className="text-sm font-medium text-[var(--color-title)] mb-0 flex justify-start items-center">
              <span className="mr-2"> Select Project *</span> <Info size={16} />
            </label>

            <select
              className="w-full border rounded-md px-3 py-2 text-[var(--color-title)] border-[var(--color-muted)] placeholder:text-[var(--color-placeholder)] bg-white mt-2 focus:outline-none"
              value={form.project}
              onChange={(e) => setForm({ ...form, project: e.target.value })}
            >
              <option value="">Project Name</option>
              <option value="project-a">Project Alpha</option>
              <option value="project-b">Project Beta</option>
              <option value="project-c">Project Gamma</option>
            </select>

            {errors.project && (
              <p className="text-xs text-red-600">{errors.project}</p>
            )}
          </div>

          {/* Type of Work */}
          <div className="space-y-2 max-w-[364px]">
            <label className="text-sm font-medium text-[var(--color-title)] mb-0 flex justify-start items-center">
              <span className="mr-2">Type of Work *</span> <Info size={16} />
            </label>

            <select
              className="w-full border rounded-md px-3 py-2 text-[var(--color-title)] border-[var(--color-muted)] placeholder:text-[var(--color-placeholder)] bg-white mt-2 focus:outline-none"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option value="">Bug fixes</option>
              <option value="bug-fixes">Bug fixes</option>
              <option value="feature">Feature Development</option>
              <option value="maintenance">Maintenance</option>
              <option value="docs">Documentation</option>
            </select>

            {errors.type && (
              <p className="text-xs text-red-600">{errors.type}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2 max-w-[494px]">
            <label className="text-sm font-medium text-[var(--color-title)]">
              Task description *
            </label>

            <textarea
              className="min-h-[120px] text-[var(--color-title)] mt-2 w-full border border-[var(--color-muted)] rounded-md px-3 py-2 resize-none bg-white focus:outline-none"
              placeholder="Write text here ..."
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
            />

            <p className="text-sm text-[var(--color-placeholder)]">
              A note for extra info
            </p>

            {errors.description && (
              <p className="text-xs text-red-600">{errors.description}</p>
            )}
          </div>

          {/* Hours */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[var(--color-title)]">
              Hours *
            </label>

            <div className="flex items-center mt-2">
              <button
                onClick={() =>
                  setForm({
                    ...form,
                    hours: Math.max(0, form.hours - 1),
                  })
                }
                className="h-10 w-10 flex justify-center items-center border border-[var(--color-muted)] text-[var(--color-title)] bg-gray-100 rounded-l-lg hover:bg-gray-100/60"
              >
                <Minus size={16} />
              </button>

              <input
                type="number"
                value={form.hours}
                onChange={(e) =>
                  setForm({
                    ...form,
                    hours: Math.max(0, Number(e.target.value)) || 0,
                  })
                }
                className="h-10 w-14 text-center border-y border-[var(--color-muted)] text-[var(--color-title)] bg-white focus:outline-none"
              />

              <button
                onClick={() =>
                  setForm({
                    ...form,
                    hours: form.hours + 1,
                  })
                }
                className="h-10 w-10 border flex justify-center items-center border-[var(--color-muted)] text-[var(--color-title)] bg-gray-100 rounded-r-lg hover:bg-gray-100/60"
              >
                <Plus size={16} />
              </button>
            </div>

            {errors.hours && (
              <p className="text-xs text-red-600">{errors.hours}</p>
            )}
          </div>
        </div>

        {/* ===== FOOTER ===== */}
        <div className="flex flex-col sm:flex-row gap-[15px] p-5 border-t  border-[var(--color-baseGrey)]">
          <button
            onClick={onSubmit}
            className="w-full rounded-md bg-[var(--color-primary)] text-white text-sm font-medium leading-[150%] py-2 hover:bg-blue-700 transition"
          >
            {editingTask ? "Edit entry" : "Add entry"}
          </button>

          <button
            onClick={onClose}
            className="w-full rounded-md border border-[var(--color-baseGrey)] text-[var(--color-title)] text-sm font-medium leading-[150%] py-2 hover:bg-muted transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
