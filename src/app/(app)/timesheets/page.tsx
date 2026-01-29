"use client";
import { useEffect, useMemo, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { ChevronDown, ArrowDown } from "lucide-react";
import Pagination from "@/components/Pagination";

// Types
type TimesheetItem = {
  weekId: string;
  range: string;
  status: "completed" | "incomplete" | "missing";
};

// Helpers
const statusOrder = ["completed", "incomplete", "missing"];

export default function TimesheetsPage() {
  const router = useRouter();
  const [data, setData] = useState<TimesheetItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [sortKey, setSortKey] = useState<"week" | "date" | "status">("week");
  const [ascending, setAscending] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [openCalendar, setOpenCalendar] = useState(false);
  const [openStatus, setOpenStatus] = useState(false);
  const [showPerPage, setShowPerPage] = useState(false);     // ← NEW
  const statusRef = useRef<HTMLDivElement | null>(null);
  const perPageRef = useRef<HTMLDivElement | null>(null);    // ← NEW

  const [range, setRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);
  const [isMobile, setIsMobile] = useState(false);

  // Close status dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (statusRef.current && !statusRef.current.contains(event.target as Node)) {
        setOpenStatus(false);
      }
      if (perPageRef.current && !perPageRef.current.contains(event.target as Node)) {
        setShowPerPage(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (from && to) {
      params.append("from", from);
      params.append("to", to);
    }
    if (statusFilter) params.append("status", statusFilter);
    const res = await fetch(`/api/timesheets?${params.toString()}`);
    const json = await res.json();
    setData(json);
    setLoading(false);
  };

  const sortedData = useMemo(() => {
    let items = [...data];
    items.sort((a, b) => {
      let valA: any;
      let valB: any;
      if (sortKey === "week") {
        valA = a.weekId;
        valB = b.weekId;
      }
      if (sortKey === "date") {
        valA = a.range;
        valB = b.range;
      }
      if (sortKey === "status") {
        valA = statusOrder.indexOf(a.status);
        valB = statusOrder.indexOf(b.status);
      }
      if (valA < valB) return ascending ? -1 : 1;
      if (valA > valB) return ascending ? 1 : -1;
      return 0;
    });
    return items;
  }, [data, sortKey, ascending]);

  const totalPages = Math.ceil(sortedData.length / perPage);
  const paginated = sortedData.slice((page - 1) * perPage, page * perPage);

  const toggleSort = (key: "week" | "date" | "status") => {
    if (sortKey === key) {
      setAscending(!ascending);
    } else {
      setSortKey(key);
      setAscending(true);
    }
  };

  const statusStyle = (status: string) => {
    if (status === "completed") return "bg-green-100 text-green-800";
    if (status === "incomplete") return "bg-yellow-100 text-yellow-800";
    return "bg-pink-100 text-pink-800";
  };

  const getWeekRange = (date: Date) => {
    const d = new Date(date);
    const day = d.getDay(); // 0 (Sun) - 6 (Sat)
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
        {/* Title */}
        <h1 className="text-2xl font-bold leading-[24px] text-[var(--color-title)]">
          Your Timesheets
        </h1>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Date Range */}
          <div className="relative w-full sm:w-auto">
            <button
              onClick={() => setOpenCalendar((p) => !p)}
              className="flex w-full sm:w-auto items-center justify-between gap-4 min-w-[180px] px-4 py-3 border border-[var(--color-muted)] rounded-xl text-sm text-[var(--color-placeholder)]"
            >
              <span>{from && to ? `${from} - ${to}` : "Date Range"}</span>
              <span>⌄</span>
            </button>
            {openCalendar && (
              <div className="absolute top-full mt-2 z-50 bg-[var(--color-page-bg)] border border-[var(--color-muted)] rounded-xl shadow-lg overflow-hidden">
                <DateRange
                  ranges={range}
                  onChange={(item: any) => {
                    const clickedDate = item.selection.startDate;
                    const { start, end } = getWeekRange(clickedDate);
                    const weekRange = {
                      startDate: start,
                      endDate: end,
                      key: "selection",
                    };
                    setRange([weekRange]);
                    const startStr = start.toISOString().split("T")[0];
                    const endStr = end.toISOString().split("T")[0];
                    setFrom(startStr);
                    setTo(endStr);
                    setPage(1);
                    fetchData();
                    setOpenCalendar(false);
                  }}
                  moveRangeOnFirstSelection={false}
                  showDateDisplay={false}
                  months={isMobile ? 1 : 2}
                  direction={isMobile ? "vertical" : "horizontal"}
                  rangeColors={["#6366f1"]}
                />
              </div>
            )}
          </div>

          {/* Status Dropdown */}
          <div ref={statusRef} className="relative w-full sm:w-auto">
            <button
              onClick={() => setOpenStatus((p) => !p)}
              className="flex w-full sm:w-auto items-center justify-between gap-3 min-w-[160px] px-3 py-3 border border-[#D1D5DB] rounded-[8px] bg-transparent text-sm text-[#6B7280] hover:bg-gray-50 transition"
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
              <div className="absolute top-full mt-2 w-full sm:w-[160px] bg-white border border-[#D1D5DB] rounded-lg shadow-md overflow-hidden z-50">
                {["completed", "incomplete", "missing"].map((status) => (
                  <button
                    key={status}
                    onClick={() => {
                      setStatusFilter(status);
                      setPage(1);
                      fetchData();
                      setOpenStatus(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-[#374151] hover:bg-gray-100 transition"
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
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
                        className={`w-3 h-3 transition-transform duration-200 ${
                          sortKey === "week" && !ascending ? "rotate-180" : ""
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
                        className={`w-3 h-3 transition-transform duration-200 ${
                          sortKey === "date" && !ascending ? "rotate-180" : ""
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
                        className={`w-3 h-3 transition-transform duration-200 ${
                          sortKey === "status" && !ascending ? "rotate-180" : ""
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
                {!loading && paginated.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-6 text-center">
                      No records
                    </td>
                  </tr>
                )}
                {paginated.map((item) => (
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
                        className="text-[var(--color-primary-bg)] font-normal text-base leading-[125%] cursor-pointer"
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

        {/* Footer – replaced select with custom dropdown */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Per page custom dropdown */}
          <div ref={perPageRef} className="relative">
            <button
              type="button"
              onClick={() => setShowPerPage(!showPerPage)}
              className="flex items-center justify-between gap-2 
                         bg-[var(--color-page-bg)] border border-[#E5E7EB] 
                         text-[#4A5565] px-5 py-1 rounded-lg font-medium text-base 
                         min-w-[88px] hover:bg-[#f3f4f6] transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            >
              <span>{perPage} rows</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  showPerPage ? "rotate-180" : ""
                }`}
              />
            </button>

            {showPerPage && (
              <div
                className="absolute bottom-full left-0 mb-2 w-full min-w-[88px] 
                           bg-white border border-[#E5E7EB] rounded-lg shadow-lg 
                           overflow-hidden z-50"
              >
                {[5, 10, 15, 20].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      setPerPage(num);
                      setPage(1);
                      setShowPerPage(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm text-[#4A5565] 
                               hover:bg-gray-50 active:bg-gray-100 transition-colors
                               ${perPage === num ? "bg-gray-100 font-medium" : ""}`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Pagination – unchanged */}
          <Pagination
  page={page}
  totalPages={totalPages}
  setPage={setPage}
/>


          {/* <div className="flex items-center gap-0">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1 border rounded disabled:opacity-40"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 border rounded ${
                  page === i + 1 ? "bg-[var(--color-primary)] text-white" : ""
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1 border rounded disabled:opacity-40"
            >
              Next
            </button>
          </div> */}
        </div>
      </div>
    </div>
  );
}