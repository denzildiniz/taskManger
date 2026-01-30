import { useState, useEffect } from "react";
import { WeekDetails as Week, Task, TaskFormState, TaskFormErrors, EditingTaskState } from "@/types";
import { generateWeekDays } from "@/lib/timesheetUtils";
import { useFetch } from "./useFetch";

export function useWeekDetails(weekId: string) {
  const [week, setWeek] = useState<Week | null>(null);
  const { loading, request } = useFetch();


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
    const data = await request<Week>(`/api/timesheets/week/${weekId}`, {
        errorMessage: "Failed to fetch week details"
    });

    if (data) {
        if (!data.days || data.days.length === 0) {
            data.days = generateWeekDays(data.range);
        }
        setWeek(data);
    } else {
        setWeek(null);
    }
  };

  useEffect(() => {
    if (weekId) fetchWeek();
  }, [weekId]);

  const addTask = async (date: string) => {
    const res = await request(`/api/timesheets/week/${weekId}`, {
        method: "POST",
        data: {
            date,
            name: form.description,
            hours: form.hours,
        },
        successMessage: "Task added successfully",
        errorMessage: "Failed to add task"
    });

    if (res) {
        fetchWeek();
    }
  };

  const updateTask = async (
    date: string,
    index: number,
    name: string,
    hours: number
  ) => {
    const res = await request(`/api/timesheets/week/${weekId}`, {
        method: "PUT",
        data: {
            date,
            taskIndex: index,
            name,
            hours,
        },
        successMessage: "Task updated successfully",
        errorMessage: "Failed to update task"
    });

    if (res) {
        fetchWeek();
    }
  };

  const deleteTask = async (date: string, index: number) => {
    const res = await request(`/api/timesheets/week/${weekId}`, {
        method: "DELETE",
        data: {
            date,
            taskIndex: index,
        },
        successMessage: "Task deleted successfully",
        errorMessage: "Failed to delete task"
    });

    if (res) {
        fetchWeek();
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
