import { WeekTimesheet, DayEntry } from "@/types";

export function generateWeekDays(range: string) {
  // Example: "15 - 19 December, 2025"

  const [startPart, endPartWithYear] = range.split("-");
  const startDay = Number(startPart.trim());
  const [endDayStr, monthStr, yearStr] = endPartWithYear
    .replace(",", "")
    .trim()
    .split(" ");

  const endDay = Number(endDayStr);
  const month = monthStr;
  const year = Number(yearStr);

  const startDate = new Date(`${month} ${startDay}, ${year}`);
  const endDate = new Date(`${month} ${endDay}, ${year}`);

  const days: DayEntry[] = [];

  let current = new Date(startDate);

  while (current <= endDate) {
    const day = current.getDay(); // 0 Sun, 6 Sat

    // Only Mon–Fri
    if (day !== 0 && day !== 6) {
      days.push({
        date: current.toISOString().split("T")[0],
        tasks: [],
      });
    }

    current.setDate(current.getDate() + 1);
  }

  return days;
}

export function calculateTotalHours(week: WeekTimesheet) {
  return week.days.reduce((weekSum, day) => {
    const dayTotal = day.tasks.reduce((sum, t) => sum + t.hours, 0);
    return weekSum + dayTotal;
  }, 0);
}

export function getStatus(totalHours: number) {
  if (totalHours === 40) return "completed";
  if (totalHours > 0 && totalHours < 40) return "incomplete";
  return "missing";
}

export function isWeekInRange(
  week: WeekTimesheet,
  from: string,
  to: string
) {
  const fromDate = new Date(from);
  const toDate = new Date(to);

  return week.days.some((day) => {
    const dayDate = new Date(day.date);
    return dayDate >= fromDate && dayDate <= toDate;
  });
}
