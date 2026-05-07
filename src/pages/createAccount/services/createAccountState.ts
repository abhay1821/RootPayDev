import type { AccountType } from "../../../types/account";
import type {
  NameErrors,
  NameValues,
} from "../components/NameStep";
import type {
  OtpMobileErrors,
  OtpMobileValues,
} from "../components/OtpMobileStep";
import type {
  PasswordErrors,
  PasswordValues,
} from "../components/PasswordStep";
import {
  INITIAL_NAME_VALUES,
  INITIAL_OTP_VALUES,
  INITIAL_PASSWORD_VALUES,
} from "./createAccountService";

export type CreateAccountState = {
  activeStep: number;
  selectedType: AccountType;
  otpValues: OtpMobileValues;
  otpErrors: OtpMobileErrors;
  otpCode: string;
  otpCodeError?: string;
  nameValues: NameValues;
  nameErrors: NameErrors;
  passwordValues: PasswordValues;
  passwordErrors: PasswordErrors;
  isSuccessDialogOpen: boolean;
  isContinuing: boolean;
};

export type CreateAccountAction =
  | { type: "setSelectedType"; payload: AccountType }
  | { type: "setOtpValues"; payload: OtpMobileValues }
  | { type: "setOtpErrors"; payload: OtpMobileErrors }
  | { type: "setOtpCode"; payload: string }
  | { type: "setOtpCodeError"; payload?: string }
  | { type: "setNameValues"; payload: NameValues }
  | { type: "setNameErrors"; payload: NameErrors }
  | { type: "setPasswordValues"; payload: PasswordValues }
  | { type: "setPasswordErrors"; payload: PasswordErrors }
  | { type: "setActiveStep"; payload: number }
  | { type: "setSuccessDialogOpen"; payload: boolean }
  | { type: "setIsContinuing"; payload: boolean }
  | { type: "clearValidationErrors" }
  | { type: "resetFlow" };

export const initialCreateAccountState: CreateAccountState = {
  activeStep: 0,
  selectedType: "personal",
  otpValues: INITIAL_OTP_VALUES,
  otpErrors: {},
  otpCode: "",
  otpCodeError: undefined,
  nameValues: INITIAL_NAME_VALUES,
  nameErrors: {},
  passwordValues: INITIAL_PASSWORD_VALUES,
  passwordErrors: {},
  isSuccessDialogOpen: false,
  isContinuing: false,
};

export function createAccountReducer(
  state: CreateAccountState,
  action: CreateAccountAction,
): CreateAccountState {
  switch (action.type) {
    case "setSelectedType":
      return { ...state, selectedType: action.payload };
    case "setOtpValues":
      return { ...state, otpValues: action.payload };
    case "setOtpErrors":
      return { ...state, otpErrors: action.payload };
    case "setOtpCode":
      return { ...state, otpCode: action.payload };
    case "setOtpCodeError":
      return { ...state, otpCodeError: action.payload };
    case "setNameValues":
      return { ...state, nameValues: action.payload };
    case "setNameErrors":
      return { ...state, nameErrors: action.payload };
    case "setPasswordValues":
      return { ...state, passwordValues: action.payload };
    case "setPasswordErrors":
      return { ...state, passwordErrors: action.payload };
    case "setActiveStep":
      return { ...state, activeStep: action.payload };
    case "setSuccessDialogOpen":
      return { ...state, isSuccessDialogOpen: action.payload };
    case "setIsContinuing":
      return { ...state, isContinuing: action.payload };
    case "clearValidationErrors":
      return {
        ...state,
        otpErrors: {},
        otpCodeError: undefined,
        nameErrors: {},
        passwordErrors: {},
      };
    case "resetFlow":
      return initialCreateAccountState;
    default:
      return state;
  }
}
