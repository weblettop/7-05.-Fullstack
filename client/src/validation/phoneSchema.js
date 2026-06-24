import * as Yup from "yup";

const currentYear = new Date().getFullYear();

export const createPhoneSchema = Yup.object({
  brand: Yup.string()
    .required("Brand is required")
    .min(2, "Min 2 characters")
    .max(50, "Max 50 characters"),
  model: Yup.string()
    .required("Model is required")
    .min(2, "Min 2 characters")
    .max(50, "Max 50 characters"),
  manufactureYear: Yup.number()
    .required("Year is required")
    .integer("Must be integer")
    .min(2000, "Min year is 2000")
    .max(currentYear, `Max year is ${currentYear}`),
  ramSize: Yup.number()
    .required("RAM is required")
    .integer("Must be integer")
    .min(1, "Min 1 GB")
    .max(64, "Max 64 GB"),
  processor: Yup.string()
    .required("Processor is required")
    .min(2, "Min 2 characters")
    .max(100, "Max 100 characters"),
  screenSize: Yup.number()
    .required("Screen size is required")
    .min(4.0, "Min 4.0 inches")
    .max(8.0, "Max 8.0 inches"),
  hasNfc: Yup.boolean(),
  color: Yup.string().required("Color is required"),
});
