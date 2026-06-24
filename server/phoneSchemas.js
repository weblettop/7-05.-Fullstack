import * as yup from 'yup';

const currentYear = new Date().getFullYear();

export const createPhoneSchema = yup.object({
  model: yup.string().min(2).max(50).required(),
  brand: yup.string().min(2).max(50).required(),
  manufactureYear: yup.number().integer().min(2000).max(currentYear).required(),
  ramSize: yup.number().integer().min(1).max(64).required(),
  processor: yup.string().min(2).max(100).required(),
  screenSize: yup.number().min(4.0).max(8.0).required(),
  hasNfc: yup.boolean(),
  color: yup.string(),
});

export const updatePhoneSchema = yup.object({
  model: yup.string().min(2).max(50),
  brand: yup.string().min(2).max(50),
  manufactureYear: yup.number().integer().min(2000).max(currentYear),
  ramSize: yup.number().integer().min(1).max(64),
  processor: yup.string().min(2).max(100),
  screenSize: yup.number().min(4.0).max(8.0),
  hasNfc: yup.boolean(),
  color: yup.string(),
});
