export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const cardNumberRegex = /^\d{16}$/;
export const nameRegex = /^[A-Za-z\s]+$/;
export const uppercaseOnlyRegex = /^[A-Z]+(\s[A-Z]+)*$/;

export const initialFormValues = {
  fullName: "",
  email: "",
  cardNumber: "",
  gender: "",
  occupation: "",
  acceptTerms: false,
  country: "",
  uppercaseCode: "",
};

export const formConfig = [
  {
    name: "fullName",
    label: "Full Name",
    type: "text",
    required: true,
    minLength: 3,
    minLengthMessage: "Full Name must be at least 3 characters.",
    regex: nameRegex,
    regexMessage:
      "Name must contain only alphabetic characters (A-Z, a-z). No numbers or special characters allowed.",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
    regex: emailRegex,
    regexMessage: "Please enter a valid email address.",
  },
  {
    name: "cardNumber",
    label: "Card Number",
    type: "text",
    required: true,
    maxLength: 16,
    maxLengthMessage: "Card number must not exceed 16 digits.",
    regex: cardNumberRegex,
    regexMessage: "Card number must be exactly 16 digits.",
  },
  {
    name: "gender",
    label: "Gender",
    type: "radio",
    required: true,
    options: [
      { label: "Male", value: "male" },
      { label: "Female", value: "female" },
    ],
  },
  {
    name: "occupation",
    label: "Occupation",
    type: "text",
    required: false,
    regex: nameRegex,
    regexMessage:
      "Occupation must contain only alphabetic characters (A-Z, a-z).",
    conditionalRequired: {
      field: "gender",
      value: "male",
      message: "Occupation is required when gender is Male.",
    },
  },
  {
    name: "acceptTerms",
    label: "I accept the terms and conditions",
    type: "checkbox",
    required: true,
  },
  {
    name: "country",
    label: "Country",
    type: "select",
    required: true,
    options: [
      { label: "Select a country", value: "" },
      { label: "United States", value: "us" },
      { label: "Canada", value: "ca" },
      { label: "United Kingdom", value: "uk" },
      { label: "India", value: "in" },
    ],
  },
  {
    name: "uppercaseCode",
    label: "Uppercase Code",
    type: "uppercase",
    required: true,
    regex: uppercaseOnlyRegex,
    regexMessage: "Only uppercase letters (A-Z) and spaces are allowed.",
  },
];
