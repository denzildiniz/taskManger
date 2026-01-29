import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

type Props = {
    perPage: number;
    setPerPage: (val: number) => void;
    setPage: (val: number) => void;
};

export default function RowsPerPage({ perPage, setPerPage, setPage }: Props) {
    const [showPerPage, setShowPerPage] = useState<boolean>(false);
    const perPageRef = useRef<HTMLDivElement | null>(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event: globalThis.MouseEvent) => {
            if (perPageRef.current && !perPageRef.current.contains(event.target as Node)) {
                setShowPerPage(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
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
    );
}
