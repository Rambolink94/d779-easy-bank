import AccountField from "@/components/account-field";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";
import type { ReactElement } from "react";
import { useSearchParams } from "react-router";
import { toast } from "sonner";

const FundTransfer = (): ReactElement => {
    const [searchParams] = useSearchParams();
    const account = searchParams.get("account");

    const onSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        toast.promise<void>(
            () => new Promise((resolve) => {
                setTimeout(() => resolve(), 2000);
            }),
            {
                loading: "Submitting.",
                success: () => 'Transfer has been submitted!',
                error: 'Error',
                position: 'top-center',
            }
        );
    };

    return (
        <>
            <title>EasyBank | Fund Transfer</title>
            <h2 className="mx-auto text-xl">Fund Transfer</h2>
            <Separator className="mt-2 mb-6" />
            <Card className="p-6">
                <form onSubmit={onSubmit} className="grid gap-6">
                    <AccountField id="from-account" label="From Account" value={account ?? ''} />

                    <AccountField id="to-account" label="To Account" includeExternal/>

                    <Field>
                        <FieldLabel htmlFor="transfer-amount">Amount</FieldLabel>
                        <InputGroup>
                            <InputGroupInput type="number" id="transfer-amount" required min={0} />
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

                    <Button>Transfer</Button>
                </form>
            </Card>
        </>
    );
};

export default FundTransfer;