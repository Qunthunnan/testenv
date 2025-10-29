import { Dropdown as DropdownView } from "../../devlink/Dropdown";
import { Option, type OptionProps } from "./Option";
import {
	useEffect,
	useRef,
	useState,
	cloneElement,
	type ReactNode,
	type ReactElement,
} from "react";

interface DropdownEvent {
	value: string | undefined;
}

interface DropdownProps {
	placeholder?: string;
	children: ReactElement<OptionProps> | ReactElement<OptionProps>[];
	onChange?: (e: DropdownEvent | undefined) => any;
}

export interface DropdownValue {
	value: string | undefined;
	text: string;
}

export default function Dropdown({
	children,
	onChange,
	placeholder = "Click and select",
}: DropdownProps) {
	const [isOpened, setIsOpened] = useState(false);
	const [value, setValue] = useState<DropdownValue | undefined>(undefined);

	const dropdownRef = useRef<HTMLDivElement | null>(null);
	const prevValue = useRef<string | undefined>(undefined);
	function changeHandler(e: DropdownEvent) {
		onChange?.(e);
	}

	useEffect(() => {
		function handleOutside(e: MouseEvent) {
			if (!dropdownRef.current?.contains(e.target as Node)) {
				setIsOpened(false);
				document.removeEventListener("click", handleOutside);
			}
		}

		if (isOpened) {
			document.addEventListener("click", handleOutside);
			return () => document.removeEventListener("click", handleOutside);
		}
	}, [isOpened]);

	useEffect(() => {
		if (value?.value !== prevValue.current) {
			changeHandler({
				value: value?.value,
			});
		}

		prevValue.current = value?.value;
	}, [value]);

	function handleClick(e: MouseEvent) {
		setIsOpened(!isOpened);
	}

	return (
		<div className="inline" ref={dropdownRef}>
			<DropdownView
				value={value?.text || placeholder}
				onClick={{
					onClick: handleClick,
				}}
				optionsPlace={
					<>
						{isOpened
							? Array.isArray(children)
								? [
										<Option
											setValue={setValue}
											value={undefined}
											key={"placeholder"}
										>
											{placeholder}
										</Option>,
										...children.map((child) =>
											cloneElement(child, {
												setValue,
												key: child.props.value,
											}),
										),
								  ]
								: [
										<Option
											setValue={setValue}
											value={undefined}
											key={0}
										>
											{placeholder}
										</Option>,
										cloneElement(children, {
											setValue,
											key: children.props.value,
										}),
								  ]
							: undefined}
					</>
				}
			></DropdownView>
		</div>
	);
}
