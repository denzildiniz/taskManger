import { NextResponse } from "next/server";
import { timesheets } from "@/lib/timesheetsData";
import {
  calculateTotalHours,
  getStatus,
  isWeekInRange
} from "@/lib/timesheetUtils";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const statusFilter = searchParams.get("status");
  const from = searchParams.get("from");
  const to = searchParams.get("to");

  let result = timesheets.map((week) => {
    const totalHours = calculateTotalHours(week);

    return {
      weekId: week.weekId,
      range: week.range,
      totalHours,
      status: getStatus(totalHours),
      rawWeek: week
    };
  });

  if (from && to) {
    result = result.filter(item =>
      isWeekInRange(item.rawWeek, from, to)
    );
  }

  if (statusFilter) {
    result = result.filter(item =>
      item.status === statusFilter
    );
  }

  return NextResponse.json(
    result.map(({ rawWeek, ...rest }) => rest)
  );
}
