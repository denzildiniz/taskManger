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
