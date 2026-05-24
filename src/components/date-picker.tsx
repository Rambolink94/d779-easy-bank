import { RiCalendarFill } from "@remixicon/react";
import { format } from "date-fns";
import { useState, type ReactElement } from "react";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Field, FieldLabel } from "./ui/field";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

const DatePicker = ({ label, id }: { label: string; id: string; }): ReactElement => {
    const [date, setDate] = useState<Date>()
    
    return (
        <Field>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        id={id}
                        className="justify-between font-normal flex"
                    >
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                        <RiCalendarFill />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        defaultMonth={date}
                    />
                </PopoverContent>
            </Popover>
        </Field>
    )
};

export default DatePicker;