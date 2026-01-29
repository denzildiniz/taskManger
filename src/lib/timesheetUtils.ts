import { WeekTimesheet } from "./timesheetsData";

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
