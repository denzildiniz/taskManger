import { useState, useRef, useEffect } from "react";
import { DateRange, Range, RangeKeyDict } from "react-date-range";
import { ChevronDown } from "lucide-react";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { TimesheetStatus } from "@/types";

// Helper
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

type Props = {
    from: string;
    setFrom: (val: string) => void;
    to: string;
    setTo: (val: string) => void;
    statusFilter: TimesheetStatus | "";
    setStatusFilter: (val: TimesheetStatus | "") => void;
    onApply: () => void; // Trigger fetch/refresh
    isMobile: boolean;
};

export default function TimesheetFilters({
    from,
    setFrom,
    to,
    setTo,
    statusFilter,
    setStatusFilter,
    onApply,
    isMobile,
}: Props) {
    const [openCalendar, setOpenCalendar] = useState<boolean>(false);
    const [openStatus, setOpenStatus] = useState<boolean>(false);

    const statusRef = useRef<HTMLDivElement | null>(null);

    // Date Range State
    const [rangeState, setRangeState] = useState<Range[]>([
        {
            startDate: new Date(),
            endDate: new Date(),
            key: "selection",
        },
    ]);

    // Close status dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event: globalThis.MouseEvent) => {
            if (statusRef.current && !statusRef.current.contains(event.target as Node)) {
                setOpenStatus(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleApplyDate = () => {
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

        onApply(); // Parent should handle page reset
        setOpenCalendar(false);
    };

    return (
        <div className="flex flex-wrap items-center gap-4">
            {/* Date Range Picker */}
            <div className="relative w-full sm:w-auto">
                <button
                    onClick={() => setOpenCalendar((prev) => !prev)}
                    className="flex w-full sm:w-auto items-center justify-between gap-3 min-w-[160px] px-3 py-3 border border-[var(--color-muted)] rounded-[8px] bg-transparent text-sm text-[var(--color-placeholder)] hover:bg-gray-50 transition"
                >
                    <span>{from && to ? `${from} - ${to}` : "Date Range"}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${openCalendar ? "rotate-180" : ""}`} />
                </button>

                {openCalendar && (
                    <div className="custom-cal absolute top-full mt-2 z-50 bg-[var(--color-page-bg)] border border-[var(--color-muted)] rounded-xl shadow-lg overflow-hidden">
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
                                onClick={handleApplyDate}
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
                    <ChevronDown className={`w-4 h-4 transition-transform ${openStatus ? "rotate-180" : ""}`} />
                </button>

                {openStatus && (
                    <div className="absolute top-full mt-2 w-full sm:w-[160px] bg-white border border-[var(--color-muted)] rounded-lg shadow-md overflow-hidden z-50">
                        {(["", "completed", "incomplete", "missing"] as const).map((status) => (
                            <button
                                key={status}
                                onClick={() => {
                                    setStatusFilter(status || "");
                                    onApply(); // Reset page to 1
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
    );
}
