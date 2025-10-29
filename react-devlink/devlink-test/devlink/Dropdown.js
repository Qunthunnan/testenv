"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./Dropdown.module.css";

export function Dropdown({
  as: _Component = _Builtin.Block,
  value = "This is the default text value",
  icon = "https://cdn.prod.website-files.com/68f901d5fc06e67248265eaf/6900bdfc6183e4e0070ae3a5_dropdown-arrow.svg",
  optionsPlace,
  onClick = {},
}) {
  return (
    <_Component
      className={_utils.cx(_styles, "dropdown")}
      tag="div"
      {...onClick}
    >
      <_Builtin.Block
        className={_utils.cx(_styles, "dropdown_wrapper")}
        tag="div"
      >
        <_Builtin.Block
          className={_utils.cx(_styles, "dropdown_content")}
          tag="div"
        >
          <_Builtin.Block
            className={_utils.cx(_styles, "dropdown_value")}
            tag="div"
            data-value=""
          >
            {value}
          </_Builtin.Block>
        </_Builtin.Block>
        <_Builtin.Block
          className={_utils.cx(_styles, "dropdown_arrow-wrapper")}
          tag="div"
        >
          <_Builtin.Image
            loading="lazy"
            width="auto"
            height="auto"
            alt=""
            src={icon}
          />
        </_Builtin.Block>
      </_Builtin.Block>
      <_Builtin.Block className={_utils.cx(_styles, "dropdown-menu")} tag="div">
        {optionsPlace}
      </_Builtin.Block>
    </_Component>
  );
}
