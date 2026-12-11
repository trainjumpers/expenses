import type { TransactionFiltersState } from "@/app/transaction/page";
import { Button } from "@/components/ui/button";
import { Calendar as DatePicker } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar } from "lucide-react";
import type React from "react";

interface DateFilterProps {
  filters: TransactionFiltersState;
  setFilters: React.Dispatch<React.SetStateAction<TransactionFiltersState>>;
}

export const DateFilter: React.FC<DateFilterProps> = ({
  filters,
  setFilters,
}) => {
  return (
    <div className="flex flex-col gap-y-2 w-full">
      <div>
        <label className="block text-[15px] mb-1">Date From</label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-40 justify-between font-normal"
            >
              {filters.dateFrom
                ? new Date(filters.dateFrom).toLocaleDateString()
                : "Select date"}
              <Calendar className="w-4 h-4 ml-2 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" side="bottom" className="p-0 w-fit">
            <DatePicker
              mode="single"
              captionLayout="dropdown"
              startMonth={new Date(1900, 0)}
              endMonth={new Date(2030, 11)}
              selected={
                filters.dateFrom ? new Date(filters.dateFrom) : undefined
              }
              onSelect={(date) => {
                setFilters({
                  ...filters,
                  dateFrom: date ? format(date, "yyyy-MM-dd") : undefined,
                });
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
      <div>
        <label className="block text-[15px] mb-1">Date To</label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-40 justify-between font-normal"
            >
              {filters.dateTo
                ? new Date(filters.dateTo).toLocaleDateString()
                : "Select date"}
              <Calendar className="w-4 h-4 ml-2 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" side="bottom" className="p-0 w-fit">
            <DatePicker
              mode="single"
              captionLayout="dropdown"
              startMonth={new Date(1900, 0)}
              endMonth={new Date(2030, 11)}
              selected={filters.dateTo ? new Date(filters.dateTo) : undefined}
              onSelect={(date) => {
                setFilters({
                  ...filters,
                  dateTo: date ? format(date, "yyyy-MM-dd") : undefined,
                });
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};
