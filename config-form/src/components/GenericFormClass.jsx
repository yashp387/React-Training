import { Component } from "react";
import { formConfig, initialFormValues } from "../config/formConfig.js";
import {
  validateField,
  validateForm,
} from "../utils/validation.js";
import {
  validateFieldWithZod,
  validateFormWithZod,
} from "../utils/zodValidation.js";
import FormField from "./FormField.jsx";

export default class GenericFormClass extends Component {
  state = {
    values: { ...initialFormValues },
    errors: {},
  };

  validateOne = (name, nextValues) => {
    if (this.props.validationMode === "zod")
      return validateFieldWithZod(name, nextValues);
    return validateField(name, nextValues[name], nextValues);
  };

  validateAll = (nextValues) => {
    return this.props.validationMode === "zod"
      ? validateFormWithZod(nextValues)
      : validateForm(nextValues);
  };

  handleChange = (name, value) => {
    this.setState((prev) => {
      const nextValues = { ...prev.values, [name]: value };
      return {
        values: nextValues,
        errors:
          this.props.validationTrigger === "onChange"
            ? {
                ...prev.errors,
                [name]: this.validateOne(name, nextValues),
                ...(name === "gender"
                  ? { occupation: this.validateOne("occupation", nextValues) }
                  : {}),
              }
            : prev.errors,
      };
    });
  };

  handleBlur = (name) => {
    if (this.props.validationTrigger !== "onBlur") return;
    this.setState((prev) => ({
      errors: { ...prev.errors, [name]: this.validateOne(name, prev.values) },
    }));
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { values } = this.state;
    const { errors: formErrors, isValid } = this.validateAll(values);

    if (!isValid) {
      this.setState({
        errors: formErrors,
      });
      return;
    }

    this.setState({
      values: { ...initialFormValues }, 
      errors: {},
    });

    console.log("Submitted values (class):", values);
  };

  handleClear = () => {
    this.setState({
      values: { ...initialFormValues },
      errors: {},
    });
  };

  render() {
    const { values, errors } = this.state;

    return (
      <div>
        <h2>Class Component Form</h2>

        <form onSubmit={this.handleSubmit} noValidate>
          {formConfig.map((field) => (
            <FormField
              key={field.name}
              field={field}
              value={values[field.name]}
              error={errors[field.name]}
              onChange={this.handleChange}
              onBlur={this.handleBlur}
            />
          ))}

          <div>
            <button type="submit">Submit</button>
            <button type="button" onClick={this.handleClear}>
              Clear / Reset
            </button>
          </div>
        </form>
      </div>
    );
  }
}
