import { cn } from "@/lib/utils";
import type { ReactElement } from "react";
import { NavLink } from "react-router";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList, navigationMenuTriggerStyle } from "./ui/navigation-menu";

export interface NavOption {
	readonly title: string;
	readonly href: string;
}

interface Props {
	readonly navOptions: NavOption[];
}

const Navigation = ({ navOptions }: Props): ReactElement => {
	return (
		<div>
			<NavigationMenu>
				<NavigationMenuList>
					{navOptions.map(option => (
						<NavigationMenuItem key={option.title}>
							<NavLink to={option.href} className={({ isActive }) => cn(navigationMenuTriggerStyle(), isActive ? 'border-b-primary border-b-2' : '')}>{option.title}</NavLink>
						</NavigationMenuItem>
					))}
				</NavigationMenuList>
			</NavigationMenu>
		</div>
	)
};

export default Navigation;