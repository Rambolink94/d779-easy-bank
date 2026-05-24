import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableFooter, TableRow } from "@/components/ui/table";
import { accounts } from "@/data/data";
import { RiArrowDownSLine, RiExchangeDollarLine, RiFileDownloadLine, RiMoreFill } from "@remixicon/react";
import type { ReactElement } from "react";
import { NavLink } from "react-router";

const toCurrencyString = (value: number): string => {
    return value.toLocaleString('us-US', { style: 'currency', currency: 'USD' });
}

const Accounts = (): ReactElement => {
    return (
        <>
            <title>EasyBank | Accounts</title>
            <h2 className="mx-auto text-xl">Accounts</h2>
            <Separator className="mt-2 mb-6" />
            <div className="flex flex-col gap-6">
                {accounts.map(({ name, type, amount, accountNumber, transactions }) => (
                    <Card size="sm" key={name}>
                        <CardHeader>
                            <CardTitle className="flex gap-3">
                                <p className="uppercase">{name} - {accountNumber}</p>
                                <Badge variant={type === 'internal' ? 'default' : 'secondary'}>{type}</Badge>
                            </CardTitle>
                            <CardAction>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant='link'>
                                            <RiMoreFill />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="min-w-56 p-2">
                                        <DropdownMenuItem>
                                            <RiFileDownloadLine />
                                            Download Latest Statement
                                        </DropdownMenuItem>
                                        {type === 'internal' && <NavLink to={`fund-transfer?account=${name}`}>
                                            <DropdownMenuItem>
                                                <RiExchangeDollarLine />
                                                Transfer Funds
                                            </DropdownMenuItem>
                                        </NavLink>}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </CardAction>
                        </CardHeader>
                        <CardContent>
                            <span className="text-3xl text-primary">
                                {toCurrencyString(amount)}
                            </span>
                            {transactions.length > 0 &&
                                <Table className="mt-6">
                                    <TableBody>
                                        {transactions.map(({ name, date, amount }) => (
                                            <TableRow key={name}>
                                                <TableCell className="py-4">{name}</TableCell>
                                                <TableCell>{date.toLocaleTimeString()}</TableCell>
                                                <TableCell className="text-right">{toCurrencyString(amount)}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                    <TableFooter>
                                        <TableRow>
                                            <TableCell colSpan={3}>
                                                <div className="w-full flex gap-2 justify-center items-center">
                                                    See More <RiArrowDownSLine />
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    </TableFooter>
                                </Table>
                            }
                        </CardContent>
                    </Card>
                ))}
            </div>
        </>
    );
};

export default Accounts;