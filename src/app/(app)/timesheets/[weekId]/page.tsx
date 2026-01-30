"use client";

import { TaskFormErrors } from "@/types";

import { useParams } from "next/navigation";
import { useWeekDetails } from "@/hooks/useWeekDetails";
import WeekHeader from "@/components/timesheets/week-details/WeekHeader";
import DailyList from "@/components/timesheets/week-details/DailyList";
import AddTaskModal from "@/components/timesheets/week-details/AddTaskModal";

export default function WeekDetailsPage() {
  const params = useParams();
  const weekId = params.weekId as string;

  const {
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
  } = useWeekDetails(weekId);

  if (loading) return <p className="p-6 text-center">Loading...</p>;
  if (!week) return <p className="p-6 text-center">No data found</p>;

  return (
    <main className="min-h-screen max-w-[1280px] rounded-md bg-white px-4 mx-auto shadow-[0px_1px_2px_-1px_#0000001A,0px_1px_3px_0px_#0000001A]">
      <div className="mx-auto px-2 py-4 ">
        <WeekHeader totalHours={week.totalHours} range={week.range} />

        <DailyList
          days={week.days}
          onEditTask={(date, index, task) => {
            setSelectedDate(date);
            setEditingTask({ date, index });
            setErrors({}); // <--- Clear errors
            setForm({
              project: "",
              type: "",
              description: task.name,
              hours: task.hours,
            });
            setShowModal(true);
          }}
          onDeleteTask={deleteTask}
          onAddTask={(date) => {
            setSelectedDate(date);
            setErrors({});
            setForm({
              project: "",
              type: "",
              description: "",
              hours: 0,
            });
            setShowModal(true);
          }}
        />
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
            const newErrors: TaskFormErrors = {};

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
                form.hours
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
