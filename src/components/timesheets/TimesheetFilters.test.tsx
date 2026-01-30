import { render, screen, fireEvent } from "@testing-library/react";
import TimesheetFilters from "./TimesheetFilters";
import "@testing-library/jest-dom";

// Mock react-date-range since we don't need to test the library itself
jest.mock("react-date-range", () => ({
  DateRange: () => <div data-testid="mock-date-range">Date Picker</div>,
}));

describe("TimesheetFilters", () => {
  const setFrom = jest.fn();
  const setTo = jest.fn();
  const setStatusFilter = jest.fn();
  const onApply = jest.fn();

  const defaultProps = {
    from: "",
    setFrom,
    to: "",
    setTo,
    statusFilter: "" as const,
    setStatusFilter,
    onApply,
    isMobile: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders filter buttons correctly", () => {
    render(<TimesheetFilters {...defaultProps} />);

    expect(screen.getByText("Date Range")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();
  });

  it("displays formatted date range when from/to are provided", () => {
    render(
      <TimesheetFilters
        {...defaultProps}
        from="2023-01-01"
        to="2023-01-07"
      />
    );

    expect(screen.getByText("2023-01-01 - 2023-01-07")).toBeInTheDocument();
  });

  it("opens status dropdown and selects a status", () => {
    render(<TimesheetFilters {...defaultProps} />);

    // Open dropdown
    const statusButton = screen.getByText("Status");
    fireEvent.click(statusButton);

    const completedOption = screen.getByText("Completed");
    expect(completedOption).toBeInTheDocument();

    // Select 'Completed'
    fireEvent.click(completedOption);

    expect(setStatusFilter).toHaveBeenCalledWith("completed");
    expect(onApply).toHaveBeenCalled();
  });

  it("opens date picker when Date Range is clicked", () => {
    render(<TimesheetFilters {...defaultProps} />);

    const dateButton = screen.getByText("Date Range");
    fireEvent.click(dateButton);

    expect(screen.getByTestId("mock-date-range")).toBeInTheDocument();
  });

  it("displays selected status text", () => {
    render(
      <TimesheetFilters
        {...defaultProps}
        statusFilter="missing"
      />
    );

    expect(screen.getByText("Missing")).toBeInTheDocument();
  });
});
