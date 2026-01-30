import React from "react";

type PaginationProps = {
  page: number;
  totalPages: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
};

const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  setPage,
}) => {
  const visiblePages = 8;

  const getPages = (): number[] => {
    let start = Math.max(1, page - 3);
    let end = Math.min(totalPages, start + visiblePages - 1);

    if (end - start < visiblePages - 1) {
      start = Math.max(1, end - visiblePages + 1);
    }

    const pages: number[] = [];

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  const pages = getPages();

  return (
    <div className="flex items-center border border-[var(--color-baseGrey)] rounded-full overflow-hidden bg-white divide-x divide-[var(--color-baseGrey)]">
      {/* Previous */}
      <button
        disabled={page === 1}
        onClick={() => setPage((p) => p - 1)}
        className="px-3 py-2 text-base font-medium text-[var(--color-bodyText)] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
      >
        Previous
      </button>

      {/* Page Numbers */}
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => setPage(p)}
          className={`px-3 py-2 text-base font-medium hover:bg-gray-100 cursor-pointer ${page === p ? "text-[var(--color-brand)] font-semibold bg-[var(--color-page-bg)]" : "text-[var(--color-bodyText)]"}`}
        >
          {p}
        </button>
      ))}

      {/* Ellipsis */}
      {pages[pages.length - 1] < totalPages - 1 && (
        <span className="px-4 py-2 text-gray-500 text-base font-medium">
          ...
        </span>
      )}

      {/* Last Page */}
      {pages[pages.length - 1] < totalPages && (
        <button
          onClick={() => setPage(totalPages)}
          className={`px-4 py-2 text-base font-medium hover:bg-gray-100 cursor-pointer ${page === totalPages ? "text-blue-600 font-semibold bg-blue-50" : "text-gray-600"}`}
        >
          {totalPages}
        </button>
      )}

      {/* Next */}
      <button
        disabled={page === totalPages}
        onClick={() => setPage((p) => p + 1)}
        className="px-3 py-2 text-base font-medium text-[var(--color-bodyText)] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
