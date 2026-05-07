import { z } from "zod";

export const otpStepSchema = z.object({
  countryCode: z.string().min(1, "Country code is required"),
  mobileNumber: z
    .string()
    .min(10, "Mobile number must be at least 10 digits")
    .max(15, "Mobile number must be at most 15 digits"),
});

export const otpCodeSchema = z.object({
  otpCode: z
    .string()
    .regex(/^\d{4}$/, "Please enter a valid 4-digit OTP"),
});

export const nameStepSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
});

export const passwordStepSchema = z
  .object({
    password: z.string().min(6, "Must be atleast 6 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Both passwords must match",
    path: ["confirmPassword"],
  });
