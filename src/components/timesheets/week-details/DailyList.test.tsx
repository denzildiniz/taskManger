import { render, screen, fireEvent } from "@testing-library/react";
import DailyList from "./DailyList";
import "@testing-library/jest-dom";
import { DayEntry, Task } from "@/types";

// Mock TaskRow to simplify testing interactions
jest.mock("./TaskRow", () => ({
  __esModule: true,
  default: ({ task, onEdit, onDelete }: { task: Task; onEdit: () => void; onDelete: () => void }) => (
    <div data-testid="task-row">
      <span>{task.name}</span>
      <button aria-label={`Edit ${task.name}`} onClick={onEdit}>Edit</button>
      <button aria-label={`Delete ${task.name}`} onClick={onDelete}>Delete</button>
    </div>
  ),
}));

const mockTasks: Task[] = [
  { name: "Task 1", hours: 2 },
  { name: "Task 2", hours: 4 },
];

const mockDays: DayEntry[] = [
  {
    date: "2023-10-23",
    tasks: mockTasks,
  },
];

describe("DailyList", () => {
  const onAddTask = jest.fn();
  const onEditTask = jest.fn();
  const onDeleteTask = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders days and tasks correctly", () => {
    render(
      <DailyList
        days={mockDays}
        onAddTask={onAddTask}
        onEditTask={onEditTask}
        onDeleteTask={onDeleteTask}
      />
    );

    // Check date rendering
    expect(screen.getByText("Oct 23")).toBeInTheDocument();

    // Check tasks rendering (via mocked TaskRow)
    expect(screen.getByText("Task 1")).toBeInTheDocument();
    expect(screen.getByText("Task 2")).toBeInTheDocument();
  });

  it("calls onAddTask when 'Add new task' button is clicked", () => {
    render(
      <DailyList
        days={mockDays}
        onAddTask={onAddTask}
        onEditTask={onEditTask}
        onDeleteTask={onDeleteTask}
      />
    );

    const checkButtons = screen.getAllByRole("button", { name: /add new task/i });
    // Since we have one day, there should be one add button
    expect(checkButtons).toHaveLength(1);
    
    fireEvent.click(checkButtons[0]);

    expect(onAddTask).toHaveBeenCalledTimes(1);
    expect(onAddTask).toHaveBeenCalledWith("2023-10-23");
  });

  it("calls onEditTask when edit is triggered from TaskRow", () => {
    render(
      <DailyList
        days={mockDays}
        onAddTask={onAddTask}
        onEditTask={onEditTask}
        onDeleteTask={onDeleteTask}
      />
    );

    const editButtons = screen.getAllByText("Edit");
    fireEvent.click(editButtons[0]); // Click edit for Task 1

    expect(onEditTask).toHaveBeenCalledTimes(1);
    // Arguments: date, index, task
    expect(onEditTask).toHaveBeenCalledWith("2023-10-23", 0, mockTasks[0]);
  });

  it("calls onDeleteTask when delete is triggered from TaskRow", () => {
    render(
      <DailyList
        days={mockDays}
        onAddTask={onAddTask}
        onEditTask={onEditTask}
        onDeleteTask={onDeleteTask}
      />
    );

    const deleteButtons = screen.getAllByText("Delete");
    fireEvent.click(deleteButtons[1]); // Click delete for Task 2

    expect(onDeleteTask).toHaveBeenCalledTimes(1);
    // Arguments: date, index
    expect(onDeleteTask).toHaveBeenCalledWith("2023-10-23", 1);
  });
});
