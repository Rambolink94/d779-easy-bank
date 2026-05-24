import { externalAccounts, internalAccounts } from "@/data/data";
import type { ReactElement } from "react";
import { Field, FieldLabel } from "./ui/field";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "./ui/select";

const AccountField = ({ id, label }: { id: string, label: string }): ReactElement => {
    return (
        <Field>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <Select required>
                <SelectTrigger id={id}>
                    <SelectValue placeholder="Select from account" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Internal</SelectLabel>
                        {internalAccounts.map(({ name }) => (
                            <SelectItem key={name} value={name}>{name.toUpperCase()}</SelectItem>
                        ))}
                    </SelectGroup>
                    <SelectGroup>
                        <SelectLabel>External</SelectLabel>
                        {externalAccounts.map(({ name }) => (
                            <SelectItem key={name} value={name}>{name.toUpperCase()}</SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>
        </Field>
    );
};

export default AccountField;