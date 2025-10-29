import * as React from "react";
import * as Types from "./types";

declare function Form(props: {
  as?: React.ElementType;
  /** Text on the form submit button.*/
  buttonText?: React.ReactNode;
}): React.JSX.Element;
