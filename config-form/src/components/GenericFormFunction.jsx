import { useState } from "react";
import { formConfig, initialFormValues } from "../config/formConfig.js";
import { validateField, validateForm } from "../utils/validation.js";
import {
  validateFieldWithZod,
  validateFormWithZod,
} from "../utils/zodValidation.js";
import FormField from "./FormField.jsx";

export default function GenericFormFunction({
  validationMode,
  validationTrigger,
}) {
  const [values, setValues] = useState(initialFormValues);
  const [errors, setErrors] = useState({});

  const validateOne = (name, nextValues) => {
    if (validationMode === "zod") return validateFieldWithZod(name, nextValues);
    return validateField(name, nextValues[name], nextValues);
  };

  const validateAll = (nextValues) => {
    return validationMode === "zod"
      ? validateFormWithZod(nextValues)
      : validateForm(nextValues);
  };

  const handleChange = (name, value) => {
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (validationTrigger === "onChange") {
      setErrors((prev) => {
        const nextErrors = { ...prev, [name]: validateOne(name, nextValues) };
        if (name === "gender")
          nextErrors.occupation = validateOne("occupation", nextValues);
        return nextErrors;
      });
    }
  };

  const handleBlur = (name) => {
    if (validationTrigger === "onBlur") {
      setErrors((prev) => ({ ...prev, [name]: validateOne(name, values) }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { errors: formErrors, isValid: formValid } = validateAll(values);
    setErrors(formErrors);

    if (!formValid) {
      return;
    }
    console.log("Submitted values (hooks):", values);

    setValues(initialFormValues);
    setErrors({});
  };

  const handleClear = () => {
    setValues(initialFormValues);
    setErrors({});
  };

  return (
    <div>
      <h2>Functional Component Form</h2>

      <form onSubmit={handleSubmit} noValidate>
        {formConfig.map((field) => (
          <FormField
            key={field.name}
            field={field}
            value={values[field.name]}
            error={errors[field.name]}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        ))}

        <div>
          <button type="submit">Submit</button>
          <button type="button" onClick={handleClear}>
            Clear / Reset
          </button>
        </div>
      </form>
    </div>
  );
}
