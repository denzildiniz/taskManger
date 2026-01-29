"use client";

import { useEffect, useState } from "react";
import Pagination from "@/components/Pagination";
import { useTimesheets } from "@/hooks/useTimesheets";
import TimesheetFilters from "@/components/timesheets/TimesheetFilters";
import TimesheetTable from "@/components/timesheets/TimesheetTable";
import RowsPerPage from "@/components/timesheets/RowsPerPage";

export default function TimesheetsPage() {
  const [isMobile, setIsMobile] = useState<boolean>(false);

  const {
    data,
    loading,
    pagination,
    page,
    setPage,
    perPage,
    setPerPage,
    statusFilter,
    setStatusFilter,
    from,
    setFrom,
    to,
    setTo,
    sortKey,
    ascending,
    toggleSort,
    refresh,
  } = useTimesheets();

  const totalPages = pagination?.totalPages ?? 1;

  // Detect mobile
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 770);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex justify-center w-full">
      <div className="w-full max-w-[1280px] p-6 flex flex-col gap-5 bg-white shadow-[0px_1px_2px_-1px_#0000001A,0px_1px_3px_0px_#0000001A] rounded-lg">
        <h1 className="text-2xl font-bold leading-[24px] text-[var(--color-title)]">
          Your Timesheets
        </h1>

        {/* Filters */}
        <TimesheetFilters
          from={from}
          setFrom={setFrom}
          to={to}
          setTo={setTo}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          onApply={() => {
            setPage(1);
          }}
          isMobile={isMobile}
        />

        {/* Table */}
        <TimesheetTable
          data={data}
          loading={loading}
          sortKey={sortKey}
          ascending={ascending}
          onSort={toggleSort}
        />

        {/* Table Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <RowsPerPage
            perPage={perPage}
            setPerPage={setPerPage}
            setPage={setPage}
          />

          <Pagination page={page} totalPages={totalPages} setPage={setPage} />
        </div>
      </div>
    </div>
  );
}