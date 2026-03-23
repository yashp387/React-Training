import { formConfig } from "../config/formConfig.js";

export function getFieldConfig(name) {
  return formConfig.find((f) => f.name === name);
}

export function validateField(name, value, allValues) {
  const config = getFieldConfig(name);
  if (!config) return "";

  const normalizedValue = typeof value === "string" ? value.trim() : value;

  const isEmpty =
    config.type === "checkbox" ? value !== true : normalizedValue === "";

  if (name === "occupation") {
    if (
      allValues.gender === "male" &&
      (!normalizedValue || normalizedValue === "")
    ) {
      return "Occupation is required when gender is Male.";
    }
  }

  if (config.required && isEmpty) {
    return `${config.label} is required.`;
  }

  if (name === "gender") {
    if (!["male", "female"].includes(value)) {
      return "Gender is required.";
    }
  }

  if (name === "acceptTerms" && value !== true) {
    return "You must accept the terms and conditions.";
  }
  if (
    typeof normalizedValue === "string" &&
    !isEmpty &&
    config.minLength &&
    normalizedValue.length < config.minLength
  ) {
    return (
      config.minLengthMessage ||
      `${config.label} must be at least ${config.minLength} characters.`
    );
  }

  if (
    typeof normalizedValue === "string" &&
    !isEmpty &&
    config.maxLength &&
    normalizedValue.length > config.maxLength
  ) {
    return (
      config.maxLengthMessage ||
      `${config.label} must not exceed ${config.maxLength} characters.`
    );
  }

  if (name === "cardNumber") {
    if (normalizedValue.length !== 16) {
      return "Card number must be exactly 16 digits.";
    }
  }
  if (config.regex && !isEmpty) {
    if (!config.regex.test(normalizedValue)) {
      return config.regexMessage || `${config.label} is invalid.`;
    }
  }

  return "";
}

export function validateForm(values) {
  const errors = {};

  for (const field of formConfig) {
    const error = validateField(field.name, values[field.name], values);
    if (error) errors[field.name] = error;
  }

  return { errors, isValid: Object.keys(errors).length === 0 };
}

export function collectErrorMessages(errors) {
  return Object.values(errors).filter(Boolean);
}
