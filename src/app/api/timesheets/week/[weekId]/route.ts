import { NextResponse } from "next/server";
import { timesheets } from "@/lib/timesheetsData";
import { calculateTotalHours, getStatus } from "@/lib/timesheetUtils";

export async function GET(
  request: Request,
  props: { params: Promise<{ weekId: string }> }
) {
  const params = await props.params;
  const weekId = Number(params.weekId); // 🔥 convert to number

  const week = timesheets.find(w => w.weekId === weekId);

  if (!week) {
    return NextResponse.json(
      { message: "Week not found" },
      { status: 404 }
    );
  }

  const totalHours = calculateTotalHours(week);

  return NextResponse.json({
    weekId: week.weekId,
    range: week.range,
    totalHours,
    status: getStatus(totalHours),
    days: week.days
  });
}
