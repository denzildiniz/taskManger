import { Info, Minus, Plus, X } from "lucide-react";
import { TaskFormState, TaskFormErrors, EditingTaskState } from "@/types";
import { Button } from "@/components/ui/Button";
import Tooltip from "@/components/ui/Tooltip";

interface AddTaskModalProps {
  form: TaskFormState;
  setForm: (form: TaskFormState) => void;
  errors: TaskFormErrors;
  editingTask: EditingTaskState | null;
  onClose: () => void;
  onSubmit: () => void;
}

export default function AddTaskModal({
  form,
  setForm,
  errors,
  editingTask,
  onClose,
  onSubmit,
}: AddTaskModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white w-full max-w-[646px] mx-4 rounded-lg border border-border shadow-lg overflow-visible">
        {/* ===== HEADER ===== */}
        <div className="flex items-center justify-between p-5 border-b border-[var(--color-baseGrey)]">
          <h2 className="text-lg font-semibold leading-[150%] text-[var(--color-title)]">
            {editingTask ? "Edit Task Entry" : "Add New Entry"}
          </h2>

          <button
            onClick={onClose}
            className="text-[var(--color-placeholder)] cursor-pointer hover:text-[var(--color-placeholder)]/70 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* ===== CONTENT ===== */}
        <div className="px-6 pb-6 space-y-5 mt-5 customModalBody">
          {/* Project */}
          <div className="space-y-2 max-w-[364px]">
            <label className="text-sm font-medium text-[var(--color-title)] mb-0 flex justify-start items-center">
              {/* <span className="mr-2"> Select Project *</span> <Info size={16} /> */}
              <span className="mr-2"> Select Project *</span>

              <Tooltip
                text="Choose the project you are working on"
                position="bottom"
              >
                <Info
                  size={16}
                  className="text-[var(--color-placeholder)] cursor-pointer"
                />
              </Tooltip>
            </label>

            <select
              className={`w-full border rounded-md px-3 py-2 cursor-pointer border-[var(--color-muted)] bg-white mt-2 focus:outline-none ${
                form.project
                  ? "text-[var(--color-title)]"
                  : "text-[var(--color-placeholder)]"
              }`}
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
              {/* <span className="mr-2"></span> <Info size={16} /> */}
              <span className="mr-2">Type of Work *</span>

              <Tooltip text="Choose the type of work" position="top">
                <Info
                  size={16}
                  className="text-[var(--color-placeholder)] cursor-pointer"
                />
              </Tooltip>
            </label>

            <select
              className={`w-full border rounded-md px-3 py-2 cursor-pointer border-[var(--color-muted)] bg-white mt-2 focus:outline-none ${
                form.type
                  ? "text-[var(--color-title)]"
                  : "text-[var(--color-placeholder)]"
              }`}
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
                className="h-10 w-10 flex justify-center items-center cursor-pointer border border-[var(--color-muted)] text-[var(--color-title)] bg-gray-100 rounded-l-lg hover:bg-gray-100/60"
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
                className="h-10 w-10 border flex justify-center items-center cursor-pointer border-[var(--color-muted)] text-[var(--color-title)] bg-gray-100 rounded-r-lg hover:bg-gray-100/60"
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
          <Button
            onClick={onSubmit}
            text={editingTask ? "Edit entry" : "Add entry"}
            className="w-full py-2 rounded-md"
          />

          <Button
            onClick={onClose}
            text="Cancel"
            variant="outlined"
            className="w-full py-2 rounded-md"
          />
        </div>
      </div>
    </div>
  );
}
