import { RiAccountCircleFill, RiBankFill, RiCashFill, RiCurrencyFill, RiCustomerServiceFill, RiExchangeDollarLine } from "@remixicon/react";
import type { ReactElement } from "react";
import Navigation, { type NavOption } from "./navigation";

const navOptions: NavOption[] = [
	{ title: 'Accounts', href: '/', icon: <RiCurrencyFill /> },
	{ title: 'Bill Payment', href: '/bill-payment', icon: <RiCashFill /> },
	{ title: 'Fund Transfer', href: 'fund-transfer', icon: <RiExchangeDollarLine /> },
	{ title: 'Customer Support', href: 'customer-support', icon: <RiCustomerServiceFill /> },
];

const Header = (): ReactElement => {
	return (
		<div className="w-full flex gap-6 justify-between mb-12">
			<div className="flex gap-2 items-center">
                <RiBankFill />
                <h1>EasyBank</h1>
            </div>
			<Navigation navOptions={navOptions}/>
			<RiAccountCircleFill />
		</div>
	)
};

export default Header;