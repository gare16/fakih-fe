"use client";

import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils"; // if you have a cn helper

import * as React from "react";

export function FilterBar() {
  const [startDate, setStartDate] = React.useState<Date | undefined>();
  const [endDate, setEndDate] = React.useState<Date | undefined>();

  return (
    <form className="flex flex-wrap gap-4">
      {/* Start Date */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-[180px] justify-start text-left font-normal",
              !startDate && "text-muted-foreground"
            )}
          >
            {startDate ? format(startDate, "dd/MM/yyyy") : "dd/mm/yyyy"}
            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0">
          <Calendar
            mode="single"
            selected={startDate}
            onSelect={setStartDate}
          />
        </PopoverContent>
      </Popover>

      {/* End Date */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-[180px] justify-start text-left font-normal",
              !endDate && "text-muted-foreground"
            )}
          >
            {endDate ? format(endDate, "dd/MM/yyyy") : "dd/mm/yyyy"}
            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0">
          <Calendar mode="single" selected={endDate} onSelect={setEndDate} />
        </PopoverContent>
      </Popover>

      {/* Verifikator */}
      <Select>
        <SelectTrigger className="w-[180px] bg-transparent">
          <SelectValue placeholder="Verifikator" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="choki">Choki</SelectItem>
          <SelectItem value="lisa">Lisa</SelectItem>
          <SelectItem value="udin">Udin</SelectItem>
        </SelectContent>
      </Select>

      {/* Pelanggan */}
      <Select>
        <SelectTrigger className="w-[180px] bg-transparent">
          <SelectValue placeholder="Pelanggan" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="supardi">Supardi</SelectItem>
          <SelectItem value="andi">Andi</SelectItem>
          <SelectItem value="budi">Budi</SelectItem>
        </SelectContent>
      </Select>

      <Button type="submit" className="text-gray">
        Search
      </Button>
    </form>
  );
}
