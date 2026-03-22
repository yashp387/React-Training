import { z } from "zod";
import {
  cardNumberRegex,
  emailRegex,
  nameRegex,
  uppercaseOnlyRegex,
} from "../config/formConfig.js";

export const formSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(3, "Full Name must be at least 3 characters.")
      .regex(
        nameRegex,
        "Name must contain only alphabetic characters (A-Z, a-z). No numbers or special characters allowed.",
      ),
    email: z.string().regex(emailRegex, "Please enter a valid email address."),
    cardNumber: z
      .string()
      .max(16, "Card number must not exceed 16 digits.")
      .regex(cardNumberRegex, "Card number must be exactly 16 digits."),
    gender: z.enum(["male", "female"], {
      required_error: "Gender is required.",
    }),
    occupation: z.string().optional(),
    acceptTerms: z.literal(true, {
      errorMap: () => ({
        message: "You must accept the terms and conditions.",
      }),
    }),
    country: z.string().min(1, "Country is required."),
    uppercaseCode: z
      .string()
      .min(1, "Uppercase Code is required.")
      .regex(uppercaseOnlyRegex, "Only uppercase letters (A-Z) and spaces are allowed."),
  })
  .refine(
    (data) =>
      data.gender !== "male" ||
      (data.occupation && data.occupation.trim() !== ""),
    {
      path: ["occupation"],
      message: "Occupation is required when gender is Male.",
    },
  );

function zodErrorsToMap(error) {
  const flat = error.flatten();
  const fieldErrors = flat.fieldErrors || {};
  const mapped = {};
  for (const key of Object.keys(fieldErrors)) {
    const first = fieldErrors[key]?.[0];
    if (first) mapped[key] = first;
  }
  return mapped;
}

export function validateFormWithZod(values) {
  const result = formSchema.safeParse(values);
  if (result.success) return { isValid: true, errors: {} };
  const errors = zodErrorsToMap(result.error);
  return { isValid: false, errors };
}

export function validateFieldWithZod(name, values) {
  const { errors } = validateFormWithZod(values);
  return errors[name] || "";
}
