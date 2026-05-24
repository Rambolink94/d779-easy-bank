import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { RiFileCopyLine } from "@remixicon/react";
import type { ReactElement } from "react";
import { toast } from "sonner";

const CustomerSupport = (): ReactElement => {
    const supportEmail = 'support@easybank.com';

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(supportEmail);
    };

    const handleChatRequest = () => {
        toast.info('Chat request initiated!', { position: 'top-center' });
    };

    return (
        <>
            <title>EasyBank | Customer Support</title>
            <h2 className="mx-auto text-xl">Customer Support</h2>
            <Separator className="mt-2 mb-6" />

            <div className="grid grid-cols-2 gap-6">
                <Card className="p-6">
                    <CardHeader>
                        <CardTitle>Start Chat</CardTitle>
                    </CardHeader>
                    <CardContent>Talk to an online agent.</CardContent>
                    <CardFooter>
                        <Button onClick={handleChatRequest}>Start Chat</Button>
                    </CardFooter>
                </Card>

                <Card className="p-6">
                    <CardHeader>
                        <CardTitle>Email Support</CardTitle>
                    </CardHeader>
                    <CardContent>Send an email to our Support email.</CardContent>
                    <CardFooter>
                        <Tooltip>
                            <TooltipTrigger className="flex gap-2 cursor-pointer" onClick={handleCopyEmail}>
                                <p>{supportEmail}</p>
                                <RiFileCopyLine />
                            </TooltipTrigger>
                            <TooltipContent className="rounded-md">
                                Copy Email
                            </TooltipContent>
                        </Tooltip>
                    </CardFooter>
                </Card>
            </div>
        </>
    );
};

export default CustomerSupport;