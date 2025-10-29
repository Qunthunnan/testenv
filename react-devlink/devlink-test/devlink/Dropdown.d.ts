import * as React from "react";
import * as Types from "./types";

declare function Dropdown(props: {
  as?: React.ElementType;
  value?: React.ReactNode;
  icon?: Types.Asset.Image;
  optionsPlace?: Types.Devlink.Slot;
  onClick?: Types.Devlink.RuntimeProps;
}): React.JSX.Element;
