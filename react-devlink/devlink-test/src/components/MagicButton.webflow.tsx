import MagicButton from "./MagicButton";
import { props } from "@webflow/data-types";
import { declareComponent } from "@webflow/react";

const MagicButtonDeclaration = declareComponent(MagicButton, {
	name: "MagicButton",
	description: "Emoji generating button",
	props: {
		text: props.Text({
			name: "Text",
			defaultValue: "Click to get emoji",
		}),
	},
});

export default MagicButtonDeclaration;
