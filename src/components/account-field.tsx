import { accounts } from "@/data/data";
import type { ReactElement } from "react";
import { Field, FieldLabel } from "./ui/field";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "./ui/select";

interface Props {
    readonly id: string;
    readonly label: string;
    readonly value?: string;
    readonly includeExternal?: boolean;
}

const AccountField = ({ id, label, value, includeExternal = false }: Props): ReactElement => {
    return (
        <Field>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <Select defaultValue={value} required>
                <SelectTrigger id={id}>
                    <SelectValue placeholder="Select from account" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        {includeExternal && <SelectLabel>Internal</SelectLabel>}
                        {accounts.filter(account => account.type === 'internal').map(({ name }) => (
                            <SelectItem key={name} value={name}>{name.toUpperCase()}</SelectItem>
                        ))}
                    </SelectGroup>
                    { includeExternal &&
                        <SelectGroup>
                            <SelectLabel>External</SelectLabel>
                            {accounts.filter(account => account.type === 'external').map(({ name }) => (
                                <SelectItem key={name} value={name}>{name.toUpperCase()}</SelectItem>
                            ))}
                        </SelectGroup>
                    }
                </SelectContent>
            </Select>
        </Field>
    );
};

export default AccountField;