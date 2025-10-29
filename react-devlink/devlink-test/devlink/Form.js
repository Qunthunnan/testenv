"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./Form.module.css";

export function Form({
  as: _Component = _Builtin.Block,
  buttonText = "Submit",
}) {
  return (
    <_Component className={_utils.cx(_styles, "form")} tag="div">
      <_Builtin.FormWrapper>
        <_Builtin.FormForm
          name="email-form"
          data-name="Email Form"
          method="get"
          id="email-form"
        >
          <_Builtin.FormTextInput
            className={_utils.cx(_styles, "form_input")}
            autoFocus={false}
            maxLength={256}
            name="name"
            data-name="Name"
            placeholder="Name"
            type="text"
            disabled={false}
            required={true}
            id="name"
          />
          <_Builtin.FormTextInput
            className={_utils.cx(_styles, "form_input")}
            autoFocus={false}
            maxLength={256}
            name="email"
            data-name="Email"
            placeholder="Email"
            type="email"
            disabled={false}
            required={true}
            id="email"
          />
          <_Builtin.FormButton
            className={_utils.cx(_styles, "form_submit-btn")}
            type="submit"
            data-wait="Please wait..."
            value={listOfElementsToText(buttonText)}
          />
        </_Builtin.FormForm>
        <_Builtin.FormSuccessMessage>
          <_Builtin.Block tag="div">
            {"Thank you! Your submission has been received!"}
          </_Builtin.Block>
        </_Builtin.FormSuccessMessage>
        <_Builtin.FormErrorMessage>
          <_Builtin.Block tag="div">
            {"Oops! Something went wrong while submitting the form."}
          </_Builtin.Block>
        </_Builtin.FormErrorMessage>
      </_Builtin.FormWrapper>
    </_Component>
  );
}
