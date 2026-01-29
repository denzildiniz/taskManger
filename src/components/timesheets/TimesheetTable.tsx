import { useRouter } from "next/navigation";
import { ArrowDown } from "lucide-react";
import { TimesheetItem, SortKey, TimesheetStatus } from "@/types";

type Props = {
    data: TimesheetItem[];
    loading: boolean;
    sortKey: SortKey;
    ascending: boolean;
    onSort: (key: SortKey) => void;
};

// Helper for status styling
const statusStyle = (status: TimesheetStatus): string => {
    if (status === "completed") return "bg-green-100 text-green-800";
    if (status === "incomplete") return "bg-yellow-100 text-yellow-800";
    return "bg-pink-100 text-pink-800";
};

export default function TimesheetTable({
    data,
    loading,
    sortKey,
    ascending,
    onSort,
}: Props) {
    const router = useRouter();

    return (
        <div className="rounded-lg overflow-hidden shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
            <div className="w-full overflow-x-auto hide-scrollbar">
                <table className="w-full min-w-[700px] text-sm">
                    <thead className="bg-[var(--color-page-bg)]">
                        <tr>
                            <th
                                onClick={() => onSort("week")}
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
                                onClick={() => onSort("date")}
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
                                onClick={() => onSort("status")}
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

                        {!loading && data.length === 0 && (
                            <tr>
                                <td colSpan={4} className="p-6 text-center">
                                    No records
                                </td>
                            </tr>
                        )}

                        {data.map((item) => (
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
    );
}
