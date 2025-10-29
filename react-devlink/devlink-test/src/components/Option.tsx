import { DropdownOption as OptionView } from "../../devlink/DropdownOption";
import type { DropdownValue } from "./Dropdown";

export interface OptionProps {
	children: string;
	value: string | undefined;
	setValue?: (value: DropdownValue) => void;
}

export function Option({ children, setValue, value }: OptionProps) {
	function clickHandler(e: MouseEvent) {
		setValue?.({
			value: value,
			text: children,
		});
	}

	return (
		<OptionView
			handler={{ onClick: clickHandler }}
			text={children}
		></OptionView>
	);
}
