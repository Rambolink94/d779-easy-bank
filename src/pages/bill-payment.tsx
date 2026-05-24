import AccountField from "@/components/account-field";
import DatePicker from "@/components/date-picker";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { payees } from "@/data/data";
import { RiAddFill } from "@remixicon/react";
import { useState, type ReactElement } from "react";
import { toast } from "sonner";


const PayeeSelect = (): ReactElement => {
    const [value, setValue] = useState("");

    const handleValueChange = (value: string) => {
        if (value === 'add-payee') {
            // clear value if adding payee.
            setValue('');

            toast.info('Payee creation WIP!', { position: 'top-center' });

            return;
        }

        setValue(value);
    };

    return (
        <Field>
            <FieldLabel htmlFor="bill-account">Bill Account</FieldLabel>
            <Select value={value} onValueChange={handleValueChange} required>
                <SelectTrigger id="bill-account">
                    <SelectValue placeholder="Select bill account" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Saved Payees</SelectLabel>
                        {payees.map(({ name }) => (
                            <SelectItem key={name} value={name}>{name.toUpperCase()}</SelectItem>
                        ))}
                    </SelectGroup>
                    <SelectGroup>
                        <SelectLabel>Add Payee</SelectLabel>
                        <SelectItem value='add-payee'>
                            <RiAddFill />
                            Add Payee
                        </SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
        </Field>
    );
};

const BillPayments = (): ReactElement => {
    const [paymentType, setPaymentType] = useState<string>('');
    const [amount, setAmount] = useState<number>(0);

    const onSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        toast.promise<void>(
            () => new Promise((resolve) => {
                setTimeout(() => resolve(), 2000);
            }),
            {
                loading: "Submitting.",
                success: () => 'Payment Submitted Successfully!',
                error: 'Error',
                position: 'top-center',
            }
        );
    };

    const onPaymentTypeChanged = (value: string) => {
        setPaymentType(value);

        if (value !== 'custom') {
            setAmount(124.54);  // set to random value to simulate non-custom payment.
        }
    }
    
    return (
        <>
            <title>EasyBank | Bill Payment</title>
            <h2 className="mx-auto text-xl">Bill Payment</h2>
            <Separator className="mt-2 mb-6" />
            <Card className="p-6">
                <form onSubmit={onSubmit} className="grid gap-6">

                    <AccountField id="from-account" label="From Account"/>

                    <PayeeSelect />

                    <Field>
                        <FieldLabel htmlFor="payment-type">Payment Type</FieldLabel>
                        <Select onValueChange={onPaymentTypeChanged} required>
                            <SelectTrigger id="payment-type">
                                <SelectValue placeholder="Select from account" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectItem value="minimum-due">Minimum Due</SelectItem>
                                    <SelectItem value="payment-to-zero">Payment to zero</SelectItem>
                                    <SelectItem value="current-statement-balance">Current Statement Balance</SelectItem>
                                    <SelectItem value="custom">Custom</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="transfer-amount">Amount</FieldLabel>
                        <InputGroup>
                            <InputGroupInput
                                type="number"
                                id="transfer-amount"
                                value={amount}
                                onChange={(e) => setAmount(Number.parseFloat(e.target.value))}
                                required
                                min={0}
                                disabled={paymentType !== 'custom'}
                            />
                            <InputGroupAddon>
                                <InputGroupText>$</InputGroupText>
                            </InputGroupAddon>
                        </InputGroup>
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="memo">Memo</FieldLabel>
                        <InputGroup>
                            <InputGroupTextarea id="memo" placeholder="Optional memo..." />
                            <InputGroupAddon align="block-end">
                                <InputGroupText className="text-xs text-muted-foreground">
                                    120 characters left
                                </InputGroupText>
                            </InputGroupAddon>
                        </InputGroup>
                    </Field>

                    <Field orientation="horizontal">
                        <Checkbox id="recurring" name="recurring" className="min-w-2" />
                        <FieldLabel htmlFor="recurring">Recurring?</FieldLabel>
                    </Field>

                    <DatePicker id="payment-date" label="Payment Date" />

                    <Button>Submit Bill Payment</Button>
                </form>
            </Card>
        </>
    );
};

export default BillPayments;