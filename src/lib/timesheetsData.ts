export type Task = {
  name: string;
  hours: number;
};

export type DayEntry = {
  date: string;
  tasks: Task[];
};

export type WeekTimesheet = {
  weekId: number;   // 🔥 now numeric
  range: string;
  days: DayEntry[];
};

export const timesheets: WeekTimesheet[] = [
  // ===================== DEC 2025 =====================

  {
    weekId: 1,
    range: "1 - 5 December, 2025",
    days: [
      { date: "2025-12-01", tasks: [{ name: "Dashboard UI", hours: 8 }] },
      { date: "2025-12-02", tasks: [{ name: "API Integration", hours: 8 }] },
      { date: "2025-12-03", tasks: [{ name: "Bug Fixes", hours: 8 }] },
      { date: "2025-12-04", tasks: [{ name: "Charts Work", hours: 8 }] },
      { date: "2025-12-05", tasks: [{ name: "Testing", hours: 8 }] }
    ]
  },

  {
    weekId: 2,
    range: "8 - 12 December, 2025",
    days: [
      { date: "2025-12-08", tasks: [{ name: "Homepage UI", hours: 6 }] },
      { date: "2025-12-09", tasks: [{ name: "Homepage UI", hours: 6 }] },
      { date: "2025-12-10", tasks: [{ name: "Auth Flow", hours: 6 }] },
      { date: "2025-12-11", tasks: [{ name: "Fixes", hours: 6 }] },
      { date: "2025-12-12", tasks: [{ name: "Review", hours: 6 }] }
    ]
  },

  {
    weekId: 3,
    range: "15 - 19 December, 2025",
    days: []
  },

  {
    weekId: 4,
    range: "22 - 26 December, 2025",
    days: [
      { date: "2025-12-22", tasks: [{ name: "Performance Work", hours: 8 }] },
      { date: "2025-12-23", tasks: [{ name: "Performance Work", hours: 8 }] },
      { date: "2025-12-24", tasks: [{ name: "Performance Work", hours: 8 }] },
      { date: "2025-12-25", tasks: [] },
      { date: "2025-12-26", tasks: [{ name: "Fixes", hours: 8 }] }
    ]
  },

  // ===================== JAN 2026 =====================

  {
    weekId: 5,
    range: "5 - 9 January, 2026",
    days: [
      { date: "2026-01-05", tasks: [{ name: "New Feature", hours: 8 }] },
      { date: "2026-01-06", tasks: [{ name: "New Feature", hours: 8 }] },
      { date: "2026-01-07", tasks: [{ name: "New Feature", hours: 8 }] },
      { date: "2026-01-08", tasks: [{ name: "Testing", hours: 8 }] },
      { date: "2026-01-09", tasks: [{ name: "Deployment", hours: 8 }] }
    ]
  },

  {
    weekId: 6,
    range: "12 - 16 January, 2026",
    days: [
      { date: "2026-01-12", tasks: [{ name: "Refactor", hours: 5 }] },
      { date: "2026-01-13", tasks: [{ name: "Refactor", hours: 5 }] },
      { date: "2026-01-14", tasks: [{ name: "Bug Fixes", hours: 5 }] }
    ]
  },

  {
    weekId: 7,
    range: "19 - 23 January, 2026",
    days: []
  },

  {
    weekId: 8,
    range: "26 - 30 January, 2026",
    days: [
      { date: "2026-01-26", tasks: [{ name: "UI Polish", hours: 8 }] },
      { date: "2026-01-27", tasks: [{ name: "UI Polish", hours: 8 }] },
      { date: "2026-01-28", tasks: [{ name: "UI Polish", hours: 8 }] },
      { date: "2026-01-29", tasks: [{ name: "UI Polish", hours: 8 }] },
      { date: "2026-01-30", tasks: [{ name: "UI Polish", hours: 8 }] }
    ]
  }
];
