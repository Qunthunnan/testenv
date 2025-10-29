"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import { Form } from "./Form";
import * as _utils from "./utils";
import _styles from "./Select.module.css";

export function Select({
  as: _Component = _Builtin.DOM,
  optionPlaceholder = "Select first",
}) {
  return (
    <_Component
      className={_utils.cx(_styles, "filters_dropdown")}
      tag="select"
      slot=""
    >
      <_Builtin.DOM
        className={_utils.cx(_styles, "filter_option")}
        tag="option"
        slot=""
      >
        {optionPlaceholder}
      </_Builtin.DOM>
      <Form />
    </_Component>
  );
}
