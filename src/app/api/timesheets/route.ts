import { NextResponse } from "next/server";
import { timesheets } from "@/lib/timesheetsData";
import { calculateTotalHours, getStatus } from "@/lib/timesheetUtils";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const statusFilter = searchParams.get("status");
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const pageStr = searchParams.get("page");
  const limitStr = searchParams.get("limit");

  const page = pageStr ? Math.max(1, Number(pageStr)) : 1;
  const limit = limitStr ? Math.max(1, Number(limitStr)) : 10;
  const skip = (page - 1) * limit;

  // 1. Map timesheets + extract startDate
  let result = timesheets.map((week) => {
    const totalHours = calculateTotalHours(week);

    // Prefer first day from days array
    let startDate = "";
    if (week.days.length > 0) {
      startDate = week.days[0].date;
    }
    // Fallback: parse from range string
    else if (week.range) {
      const match = week.range.match(
        /^(\d{1,2})\s*-\s*\d{1,2}\s*([A-Za-z]+),\s*(\d{4})$/,
      );
      if (match) {
        const [_, dayStr, monthStr, yearStr] = match;
        const monthMap: Record<string, number> = {
          January: 0,
          February: 1,
          March: 2,
          April: 3,
          May: 4,
          June: 5,
          July: 6,
          August: 7,
          September: 8,
          October: 9,
          November: 10,
          December: 11,
        };
        const month = monthMap[monthStr.trim()];
        if (month !== undefined) {
          const day = parseInt(dayStr, 10);
          startDate = `${yearStr}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        }
      }
    }

    return {
      weekId: week.weekId,
      range: week.range,
      totalHours,
      status: getStatus(totalHours),
      startDate,
    };
  });

  // 2. Date range filter using startDate (super fast & reliable)
  if (from && to) {
    const fromDate = new Date(from);
    const toDate = new Date(to);
    toDate.setHours(23, 59, 59, 999);

    result = result.filter((item) => {
      if (!item.startDate) return false;
      const weekStart = new Date(item.startDate);
      return weekStart >= fromDate && weekStart <= toDate;
    });
  }

  // 3. Status filter
  if (statusFilter) {
    result = result.filter((item) => item.status === statusFilter);
  }

  // 4. Pagination
  const total = result.length;
  const paginated = result.slice(skip, skip + limit);

  // 5. Return response
  return NextResponse.json({
    data: paginated,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  });
}
