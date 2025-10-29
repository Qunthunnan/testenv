"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./DropdownOption.module.css";

export function DropdownOption({
  as: _Component = _Builtin.Block,
  text = "This is the default text value",
  handler = {},
}) {
  return (
    <_Component
      className={_utils.cx(_styles, "dropdown_option")}
      tag="div"
      {...handler}
    >
      <_Builtin.Block className={_utils.cx(_styles, "text-block-2")} tag="div">
        {text}
      </_Builtin.Block>
    </_Component>
  );
}
