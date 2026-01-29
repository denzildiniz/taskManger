"use client";

import { useEffect, useMemo, useState, useRef, MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { DateRange, Range, RangeKeyDict } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { ChevronDown, ArrowDown } from "lucide-react";
import Pagination from "@/components/Pagination";

// ────────────────────────────────────────────────
// Types
// ────────────────────────────────────────────────

type TimesheetStatus = "completed" | "incomplete" | "missing";

type TimesheetItem = {
  weekId: number;
  range: string;
  totalHours: number;
  status: TimesheetStatus;
  startDate: string; // ISO format "YYYY-MM-DD"
};

type PaginationInfo = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

type SortKey = "week" | "date" | "status";

// ────────────────────────────────────────────────
// Helpers
// ────────────────────────────────────────────────

const statusOrder: TimesheetStatus[] = ["completed", "incomplete", "missing"];

// ────────────────────────────────────────────────
// Component
// ────────────────────────────────────────────────

export default function TimesheetsPage() {
  const router = useRouter();

  const [data, setData] = useState<TimesheetItem[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [sortKey, setSortKey] = useState<SortKey>("week");
  const [ascending, setAscending] = useState<boolean>(true);
  const [statusFilter, setStatusFilter] = useState<TimesheetStatus | "">("");
  const [from, setFrom] = useState<string>("");
  const [to, setTo] = useState<string>("");
  const [openCalendar, setOpenCalendar] = useState<boolean>(false);
  const [openStatus, setOpenStatus] = useState<boolean>(false);
  const [showPerPage, setShowPerPage] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  const statusRef = useRef<HTMLDivElement | null>(null);
  const perPageRef = useRef<HTMLDivElement | null>(null);

  const [rangeState, setRangeState] = useState<Range[]>([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const [page, setPage] = useState<number>(1);
  const [perPage, setPerPage] = useState<number>(5);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: globalThis.MouseEvent) => {
      if (statusRef.current && !statusRef.current.contains(event.target as Node)) {
        setOpenStatus(false);
      }
      if (perPageRef.current && !perPageRef.current.contains(event.target as Node)) {
        setShowPerPage(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Detect mobile
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fetch data
  useEffect(() => {
    fetchData();
  }, [page, perPage, statusFilter, from, to]);

  const fetchData = async (): Promise<void> => {
    setLoading(true);

    const params = new URLSearchParams();
    if (from && to) {
      params.append("from", from);
      params.append("to", to);
    }
    if (statusFilter) params.append("status", statusFilter);
    params.append("page", page.toString());
    params.append("limit", perPage.toString());

    try {
      const res = await fetch(`/api/timesheets?${params.toString()}`);
      if (!res.ok) throw new Error("Network response was not ok");

      const json = await res.json();
      setData(json.data ?? []);
      setPagination(json.pagination ?? null);
    } catch (err) {
      console.error("Fetch error:", err);
      setData([]);
      setPagination(null);
    } finally {
      setLoading(false);
    }
  };

  // Sorted data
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

  const totalPages = pagination?.totalPages ?? 1;

  const toggleSort = (key: SortKey): void => {
    if (sortKey === key) {
      setAscending((prev) => !prev);
    } else {
      setSortKey(key);
      setAscending(true);
    }
  };

  const statusStyle = (status: TimesheetStatus): string => {
    if (status === "completed") return "bg-green-100 text-green-800";
    if (status === "incomplete") return "bg-yellow-100 text-yellow-800";
    return "bg-pink-100 text-pink-800";
  };

  const getWeekRange = (date: Date): { start: Date; end: Date } => {
    const d = new Date(date);
    const day = d.getDay();
    const diffToMonday = day === 0 ? -6 : 1 - day;
    const start = new Date(d);
    start.setDate(d.getDate() + diffToMonday);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    return { start, end };
  };

  return (
    <div className="flex justify-center w-full">
      <div className="w-full max-w-[1280px] p-6 flex flex-col gap-5 bg-white shadow-[0px_1px_2px_-1px_#0000001A,0px_1px_3px_0px_#0000001A] rounded-lg">
        <h1 className="text-2xl font-bold leading-[24px] text-[var(--color-title)]">
          Your Timesheets
        </h1>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Date Range Picker */}
          <div className="relative w-full sm:w-auto">
            <button
              onClick={() => setOpenCalendar((prev) => !prev)}
              className="flex w-full sm:w-auto items-center justify-between gap-3 min-w-[160px] px-3 py-3 border border-[var(--color-muted)] rounded-[8px] bg-transparent text-sm text-[var(--color-placeholder)] hover:bg-gray-50 transition"
            >
              <span>{from && to ? `${from} - ${to}` : "Date Range"}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform `}
              />
            </button>

            {openCalendar && (
              <div className="absolute top-full mt-2 z-50 bg-[var(--color-page-bg)] border border-[var(--color-muted)] rounded-xl shadow-lg overflow-hidden">
                <DateRange
                  editableDateInputs={true}
                  ranges={rangeState}
                  onChange={(ranges: RangeKeyDict) => {
                    setRangeState([ranges.selection]);
                  }}
                  moveRangeOnFirstSelection={false}
                  showDateDisplay={false}
                  months={isMobile ? 1 : 2}
                  direction={isMobile ? "vertical" : "horizontal"}
                  rangeColors={["#6366f1"]}
                />

                {/* Apply button */}
                <div className="p-3 border-t flex justify-end">
                  <button
                    onClick={() => {
                      let start = rangeState[0].startDate!;
                      let end = rangeState[0].endDate!;

                      // If single day clicked → expand to full week
                      if (start.getTime() === end.getTime()) {
                        const week = getWeekRange(start);
                        start = week.start;
                        end = week.end;
                      }

                      const startStr = start.toISOString().split("T")[0];
                      const endStr = end.toISOString().split("T")[0];

                      setFrom(startStr);
                      setTo(endStr);
                      setPage(1);
                      fetchData();
                      setOpenCalendar(false);
                    }}
                    className="px-5 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Status Filter */}
          <div ref={statusRef} className="relative w-full sm:w-auto">
            <button
              onClick={() => setOpenStatus((prev) => !prev)}
              className="flex w-full sm:w-auto items-center justify-between gap-3 min-w-[160px] px-3 py-3 border border-[var(--color-muted)] rounded-[8px] bg-transparent text-sm text-[var(--color-placeholder)] hover:bg-gray-50 transition"
            >
              <span>
                {statusFilter
                  ? statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1)
                  : "Status"}
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${openStatus ? "rotate-180" : ""}`}
              />
            </button>

            {openStatus && (
              <div className="absolute top-full mt-2 w-full sm:w-[160px] bg-white border border-[var(--color-muted)] rounded-lg shadow-md overflow-hidden z-50">
                {(["", "completed", "incomplete", "missing"] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => {
                      setStatusFilter(status || "");
                      setPage(1);
                      fetchData();
                      setOpenStatus(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-[#374151] hover:bg-gray-100 transition"
                  >
                    {status ? status.charAt(0).toUpperCase() + status.slice(1) : "All"}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="rounded-lg overflow-hidden shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
          <div className="w-full overflow-x-auto hide-scrollbar">
            <table className="w-full min-w-[700px] text-sm">
              <thead className="bg-[var(--color-page-bg)]">
                <tr>
                  <th
                    onClick={() => toggleSort("week")}
                    className="w-[107px] cursor-pointer text-xs font-semibold leading-[150%] uppercase px-4 py-4 text-left whitespace-nowrap text-[var(--color-placeholder)]"
                  >
                    <div className="flex items-center gap-1 justify-between">
                      Week #
                      <ArrowDown
                        className={`w-3 h-3 transition-transform duration-200 ${sortKey === "week"
                            ? ascending
                              ? ""
                              : "rotate-180"
                            : "opacity-30"
                          }`}
                      />
                    </div>
                  </th>

                  <th
                    onClick={() => toggleSort("date")}
                    className="cursor-pointer text-xs font-semibold leading-[150%] uppercase px-4 py-4 text-left whitespace-nowrap text-[var(--color-placeholder)]"
                  >
                    <div className="flex items-center gap-1">
                      Date
                      <ArrowDown
                        className={`w-3 h-3 transition-transform duration-200 ${sortKey === "date"
                            ? ascending
                              ? ""
                              : "rotate-180"
                            : "opacity-30"
                          }`}
                      />
                    </div>
                  </th>

                  <th
                    onClick={() => toggleSort("status")}
                    className="cursor-pointer text-xs font-semibold leading-[150%] uppercase px-4 py-4 text-left whitespace-nowrap text-[var(--color-placeholder)]"
                  >
                    <div className="flex items-center gap-1">
                      Status
                      <ArrowDown
                        className={`w-3 h-3 transition-transform duration-200 ${sortKey === "status"
                            ? ascending
                              ? ""
                              : "rotate-180"
                            : "opacity-30"
                          }`}
                      />
                    </div>
                  </th>

                  <th className="px-4 py-4 w-[121px] text-xs font-semibold leading-[150%] uppercase text-center whitespace-nowrap text-[var(--color-placeholder)]">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={4} className="p-6 text-center">
                      Loading...
                    </td>
                  </tr>
                )}

                {!loading && sortedData.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-6 text-center">
                      No records
                    </td>
                  </tr>
                )}

                {sortedData.map((item) => (
                  <tr
                    key={item.weekId}
                    className="border-t border-[var(--color-muted)]/50"
                  >
                    <td className="bg-[var(--color-page-bg)] text-[var(--color-title)] px-4 py-4 font-normal text-sm leading-[150%] whitespace-nowrap">
                      {item.weekId}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-[var(--color-placeholder)] text-sm font-medium leading-[150%]">
                      {item.range}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span
                        className={`px-[10px] py-[2px] rounded-md text-xs font-medium leading-[150%] uppercase ${statusStyle(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center whitespace-nowrap">
                      <button
                        onClick={() => router.push(`/timesheets/${item.weekId}`)}
                        className="text-[var(--color-primary-bg)] font-normal text-base leading-[125%] cursor-pointer hover:underline"
                      >
                        {item.status === "completed"
                          ? "View"
                          : item.status === "incomplete"
                            ? "Update"
                            : "Create"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Rows per page */}
          <div ref={perPageRef} className="relative">
            <button
              type="button"
              onClick={() => setShowPerPage((prev) => !prev)}
              className="flex items-center justify-between gap-2 bg-[var(--color-page-bg)] border border-[#E5E7EB] text-[#4A5565] px-5 py-1 rounded-lg font-medium text-base min-w-[88px] hover:bg-[#f3f4f6] transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            >
              <span>{perPage} rows</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${showPerPage ? "rotate-180" : ""}`}
              />
            </button>

            {showPerPage && (
              <div className="absolute bottom-full left-0 mb-2 w-full min-w-[88px] bg-white border border-[#E5E7EB] rounded-lg shadow-lg overflow-hidden z-50">
                {[5, 10, 15, 20].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      setPerPage(num);
                      setPage(1);
                      setShowPerPage(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm text-[#4A5565] hover:bg-gray-50 active:bg-gray-100 transition-colors ${perPage === num ? "bg-gray-100 font-medium" : ""
                      }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Pagination */}
          <Pagination page={page} totalPages={totalPages} setPage={setPage} />
        </div>
      </div>
    </div>
  );
}