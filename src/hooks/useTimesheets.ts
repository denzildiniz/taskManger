import { useState, useEffect, useMemo, useCallback } from "react";
import {
    TimesheetItem,
    PaginationInfo,
    SortKey,
    TimesheetStatus
} from "@/types";
import { useFetch } from "./useFetch";

const statusOrder: TimesheetStatus[] = ["completed", "incomplete", "missing"];

export function useTimesheets() {
    const [data, setData] = useState<TimesheetItem[]>([]);
    const [pagination, setPagination] = useState<PaginationInfo | null>(null);
    const { loading, request } = useFetch();

    // Filtering & Pagination
    const [page, setPage] = useState<number>(1);
    const [perPage, setPerPage] = useState<number>(5);
    const [statusFilter, setStatusFilter] = useState<TimesheetStatus | "">("");
    const [from, setFrom] = useState<string>("");
    const [to, setTo] = useState<string>("");

    // Sorting
    const [sortKey, setSortKey] = useState<SortKey>("week");
    const [ascending, setAscending] = useState<boolean>(true);

    const fetchData = useCallback(async () => {
        const params = new URLSearchParams();
        if (from && to) {
            params.append("from", from);
            params.append("to", to);
        }
        if (statusFilter) params.append("status", statusFilter);
        params.append("page", page.toString());
        params.append("limit", perPage.toString());

        const json = await request<{ data: TimesheetItem[], pagination: PaginationInfo }>(`/api/timesheets?${params.toString()}`);
        
        if (json) {
            setData(json.data ?? []);
            setPagination(json.pagination ?? null);
        } else {
            setData([]);
            setPagination(null);
        }
    }, [page, perPage, statusFilter, from, to, request]);

    // Fetch on dependency change
    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // Sorted data logic
    const sortedData = useMemo<TimesheetItem[]>(() => {
        const items = [...data];

        items.sort((a, b) => {
            let comparison = 0;

            if (sortKey === "week") {
                comparison = a.weekId - b.weekId;
            } else if (sortKey === "date") {
                if (a.startDate && b.startDate) {
                    const dateA = new Date(a.startDate);
                    const dateB = new Date(b.startDate);
                    comparison = dateA.getTime() - dateB.getTime();
                } else {
                    comparison = a.range.localeCompare(b.range);
                }
            } else if (sortKey === "status") {
                const idxA = statusOrder.indexOf(a.status);
                const idxB = statusOrder.indexOf(b.status);
                comparison = idxA - idxB;
            }

            return ascending ? comparison : -comparison;
        });

        return items;
    }, [data, sortKey, ascending]);

    const toggleSort = (key: SortKey) => {
        if (sortKey === key) {
            setAscending((prev) => !prev);
        } else {
            setSortKey(key);
            setAscending(true);
        }
    };

    return {
        // Data
        data: sortedData,
        loading,
        pagination,

        // State setters
        setPage,
        setPerPage,
        setStatusFilter,
        setFrom,
        setTo,
        toggleSort,

        // State values
        page,
        perPage,
        statusFilter,
        from,
        to,
        sortKey,
        ascending,

        // Actions
        refresh: fetchData,
    };
}
