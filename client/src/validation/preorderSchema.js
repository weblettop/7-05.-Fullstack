import * as Yup from "yup";

export const preorderSchema = Yup.object({
  orderDate: Yup.date().required("Date is required"),
  status: Yup.string()
    .oneOf(["pending", "confirmed", "done"])
    .required("Status is required"),
  quantity: Yup.number()
    .integer("Must be an integer")
    .min(1, "Minimum 1")
    .required("Quantity is required"),
  customerPhone: Yup.string().required("Customer phone is required"),
});
