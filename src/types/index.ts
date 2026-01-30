// Timesheet Types

export type TimesheetStatus = "completed" | "incomplete" | "missing";

export type TimesheetItem = {
    weekId: number;
    range: string;
    totalHours: number;
    status: TimesheetStatus;
    startDate: string; // ISO format "YYYY-MM-DD"
};

export type PaginationInfo = {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
};

export type SortKey = "week" | "date" | "status";

export type Task = {
  name: string;
  hours: number;
};

export type DayEntry = {
  date: string;
  tasks: Task[];
};

export type WeekTimesheet = {
  weekId: number;
  range: string;
  days: DayEntry[];
};


export type WeekDetails = WeekTimesheet & {
  totalHours: number;
  status: string;
};

export interface TaskFormState {
  project: string;
  type: string;
  description: string;
  hours: number;
}

export interface TaskFormErrors {
  project?: string;
  type?: string;
  description?: string;
  hours?: string;
}

export interface EditingTaskState {
  date: string;
  index: number;
}
