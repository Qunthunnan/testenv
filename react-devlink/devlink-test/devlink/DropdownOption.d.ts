import * as React from "react";
import * as Types from "./types";

declare function DropdownOption(props: {
  as?: React.ElementType;
  text?: React.ReactNode;
  handler?: Types.Devlink.RuntimeProps;
}): React.JSX.Element;
