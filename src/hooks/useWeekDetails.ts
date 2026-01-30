import { useState, useEffect } from "react";
import { WeekDetails as Week, Task, TaskFormState, TaskFormErrors, EditingTaskState } from "@/types";
import { generateWeekDays } from "@/lib/timesheetUtils";
import { useToast } from "@/components/providers/ToastProvider";

export function useWeekDetails(weekId: string) {
  const [week, setWeek] = useState<Week | null>(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<EditingTaskState | null>(null);

  const [form, setForm] = useState<TaskFormState>({
    project: "",
    type: "",
    description: "",
    hours: 0,
  });

  const [errors, setErrors] = useState<TaskFormErrors>({});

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
      showToast("Failed to fetch week details", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (weekId) fetchWeek();
  }, [weekId]);

  const addTask = async (date: string) => {
    try {
      const res = await fetch(`/api/timesheets/week/${weekId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date,
          name: form.description,
          hours: form.hours,
        }),
      });

      if (!res.ok) throw new Error("Failed to add task");

      showToast("Task added successfully", "success");
      fetchWeek();
    } catch (error) {
      showToast("Failed to add task", "error");
    }
  };

  const updateTask = async (
    date: string,
    index: number,
    name: string,
    hours: number
  ) => {
    try {
      const res = await fetch(`/api/timesheets/week/${weekId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date,
          taskIndex: index,
          name,
          hours,
        }),
      });

      if (!res.ok) throw new Error("Failed to update task");

      showToast("Task updated successfully", "success");
      fetchWeek();
    } catch (error) {
      showToast("Failed to update task", "error");
    }
  };

  const deleteTask = async (date: string, index: number) => {
    try {
      const res = await fetch(`/api/timesheets/week/${weekId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date,
          taskIndex: index,
        }),
      });

      if (!res.ok) throw new Error("Failed to delete task");

      showToast("Task deleted successfully", "success");
      fetchWeek();
    } catch (error) {
      showToast("Failed to delete task", "error");
    }
  };

  return {
    week,
    loading,
    showModal,
    setShowModal,
    selectedDate,
    setSelectedDate,
    editingTask,
    setEditingTask,
    form,
    setForm,
    errors,
    setErrors,
    addTask,
    updateTask,
    deleteTask,
  };
}
