import { RiAccountCircleFill, RiBankFill } from "@remixicon/react";
import type { ReactElement } from "react";
import Navigation, { type NavOption } from "./navigation";

const navOptions: NavOption[] = [
	{ title: 'Accounts', href: '/' },
	{ title: 'Bill Payment', href: '/bill-payment' },
	{ title: 'Fund Transfer', href: 'fund-transfer' },
	{ title: 'Customer Support', href: 'customer-support' },
];

const Header = (): ReactElement => {
	return (
		<div className="w-full flex gap-6 justify-between">
			<RiBankFill />
			<Navigation navOptions={navOptions}/>
			<RiAccountCircleFill />
		</div>
	)
};

export default Header;