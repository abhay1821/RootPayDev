import type { NameErrors, NameValues } from "../components/NameStep";
import type {
  OtpMobileErrors,
  OtpMobileValues,
} from "../components/OtpMobileStep";
import type { PasswordErrors, PasswordValues } from "../components/PasswordStep";
import {
  nameStepSchema,
  otpCodeSchema,
  otpStepSchema,
  passwordStepSchema,
} from "../utils/createAccountSchemas";

export const TOTAL_STEPS = 5;

export const INITIAL_OTP_VALUES: OtpMobileValues = {
  countryCode: "+91",
  mobileNumber: "",
};

export const INITIAL_NAME_VALUES: NameValues = {
  firstName: "",
  lastName: "",
};

export const INITIAL_PASSWORD_VALUES: PasswordValues = {
  password: "",
  confirmPassword: "",
};

type ContinueInput = {
  activeStep: number;
  otpValues: OtpMobileValues;
  otpCode: string;
  nameValues: NameValues;
  passwordValues: PasswordValues;
};

type ContinueResult =
  | { type: "nextStep"; nextStep: number }
  | { type: "otpErrors"; errors: OtpMobileErrors }
  | { type: "otpCodeError"; error?: string }
  | { type: "nameErrors"; errors: NameErrors }
  | { type: "passwordErrors"; errors: PasswordErrors }
  | { type: "openSuccessDialog" };

const getClampedNextStep = (activeStep: number) =>
  Math.min(activeStep + 1, TOTAL_STEPS - 1);

export const getBackStep = (activeStep: number) => Math.max(activeStep - 1, 0);

export function resolveContinueAction({
  activeStep,
  otpValues,
  otpCode,
  nameValues,
  passwordValues,
}: ContinueInput): ContinueResult {
  if (activeStep === 0) {
    return { type: "nextStep", nextStep: 1 };
  }

  if (activeStep === 1) {
    const validationResult = otpStepSchema.safeParse(otpValues);
    if (!validationResult.success) {
      const fieldErrors = validationResult.error.flatten().fieldErrors;
      return {
        type: "otpErrors",
        errors: {
          countryCode: fieldErrors.countryCode?.[0],
          mobileNumber: fieldErrors.mobileNumber?.[0],
        },
      };
    }
    return { type: "nextStep", nextStep: getClampedNextStep(activeStep) };
  }

  if (activeStep === 2) {
    const validationResult = otpCodeSchema.safeParse({ otpCode });
    if (!validationResult.success) {
      return {
        type: "otpCodeError",
        error: validationResult.error.flatten().fieldErrors.otpCode?.[0],
      };
    }
    return { type: "nextStep", nextStep: getClampedNextStep(activeStep) };
  }

  if (activeStep === 3) {
    const validationResult = nameStepSchema.safeParse(nameValues);
    if (!validationResult.success) {
      const fieldErrors = validationResult.error.flatten().fieldErrors;
      return {
        type: "nameErrors",
        errors: {
          firstName: fieldErrors.firstName?.[0],
          lastName: fieldErrors.lastName?.[0],
        },
      };
    }
    return { type: "nextStep", nextStep: getClampedNextStep(activeStep) };
  }

  if (activeStep === 4) {
    const validationResult = passwordStepSchema.safeParse(passwordValues);
    if (!validationResult.success) {
      const fieldErrors = validationResult.error.flatten().fieldErrors;
      return {
        type: "passwordErrors",
        errors: {
          password: fieldErrors.password?.[0],
          confirmPassword: fieldErrors.confirmPassword?.[0],
        },
      };
    }
    return { type: "openSuccessDialog" };
  }

  return { type: "nextStep", nextStep: getClampedNextStep(activeStep) };
}
