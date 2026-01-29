import { NextResponse } from "next/server";
import { timesheets } from "@/lib/timesheetsData";
import { calculateTotalHours, getStatus } from "@/lib/timesheetUtils";

// ===================== GET WEEK DETAILS =====================
// ===================== GET WEEK DETAILS =====================
export async function GET(
  request: Request,
  props: { params: Promise<{ weekId: string }> }
) {
  const params = await props.params;
  const weekId = Number(params.weekId);

  const week = timesheets.find(w => w.weekId === weekId);

  if (!week) {
    return NextResponse.json({ message: "Week not found" }, { status: 404 });
  }

  return NextResponse.json({
    ...week,
    totalHours: calculateTotalHours(week),
    status: getStatus(calculateTotalHours(week))
  });
}

// ===================== CREATE TASK =====================
export async function POST(
  request: Request,
  props: { params: Promise<{ weekId: string }> }
) {
  const params = await props.params;
  const weekId = Number(params.weekId);
  const { date, name, hours } = await request.json();

  const week = timesheets.find(w => w.weekId === weekId);
  if (!week) {
    return NextResponse.json({ message: "Week not found" }, { status: 404 });
  }

  let day = week.days.find(d => d.date === date);

  if (!day) {
    day = { date, tasks: [] };
    week.days.push(day);
  }

  day.tasks.push({ name, hours });

  return NextResponse.json({ message: "Task added", week });
}

// ===================== UPDATE TASK =====================
export async function PUT(
  request: Request,
  props: { params: Promise<{ weekId: string }> }
) {
  const params = await props.params;
  const weekId = Number(params.weekId);
  const { date, taskIndex, name, hours } = await request.json();

  const week = timesheets.find(w => w.weekId === weekId);
  if (!week) return NextResponse.json({ message: "Week not found" }, { status: 404 });

  const day = week.days.find(d => d.date === date);
  if (!day || !day.tasks[taskIndex]) {
    return NextResponse.json({ message: "Task not found" }, { status: 404 });
  }

  day.tasks[taskIndex] = { name, hours };

  return NextResponse.json({ message: "Task updated", week });
}

// ===================== DELETE TASK =====================
export async function DELETE(
  request: Request,
  props: { params: Promise<{ weekId: string }> }
) {
  const params = await props.params;
  const weekId = Number(params.weekId);
  const { date, taskIndex } = await request.json();

  const week = timesheets.find(w => w.weekId === weekId);
  if (!week) return NextResponse.json({ message: "Week not found" }, { status: 404 });

  const day = week.days.find(d => d.date === date);
  if (!day || !day.tasks[taskIndex]) {
    return NextResponse.json({ message: "Task not found" }, { status: 404 });
  }

  day.tasks.splice(taskIndex, 1);

  return NextResponse.json({ message: "Task deleted", week });
}
