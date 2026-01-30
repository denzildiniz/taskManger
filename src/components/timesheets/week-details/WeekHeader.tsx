import { ProgressRange } from "@/components/ProgressRange";

interface Props {
  totalHours: number;
  range: string;
}

export default function WeekHeader({ totalHours, range }: Props) {
  const targetHours = 40;

  return (
    <>
      <div className="flex items-start md:items-end justify-between flex-col md:flex-row gap-5 md:gap-0">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-title)] leading-[24px] font-semibold">
            This week’s timesheet
          </h1>
        </div>

        <ProgressRange current={totalHours} total={targetHours} />
      </div>

      <div className="mt-6 text-sm leading-[150%] font-normal text-[var(--color-placeholder)]">
        {range}
      </div>
    </>
  );
}
