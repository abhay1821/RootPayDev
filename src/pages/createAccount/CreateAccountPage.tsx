import { useReducer } from "react";
import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import { Box, Paper, Stack, Typography } from "@mui/material";
import { AccountSuccessDialog } from "../../components/AccountSuccessDialog";
import { StepActionButton } from "../../components/StepActionButton";
import { IllustrationSvg } from "../../components/icons/IllustrationSvg";
import {
  actionButtonsSx,
  accountTypeHeadingSx,
  illustrationBoxSx,
  leftIntroTextSx,
  leftPanelSx,
  leftSubtitleTextSx,
  leftTitleTextSx,
  pageRootSx,
  pageStackSx,
  paperContainerSx,
  progressTrackSx,
  rightPanelSx,
} from "./utils/createAccountStyles";
import { AccountTypeOption } from "./components/AccountTypeOption";
import { NameStep } from "./components/NameStep";
import { OtpCodeStep } from "./components/OtpCodeStep";
import { OtpMobileStep } from "./components/OtpMobileStep";
import { PasswordStep } from "./components/PasswordStep";
import {
  getBackStep,
  resolveContinueAction,
  TOTAL_STEPS,
} from "./services/createAccountService";
import {
  createAccountReducer,
  initialCreateAccountState,
} from "./services/createAccountState";

export function CreateAccountPage() {
  const [state, dispatch] = useReducer(
    createAccountReducer,
    initialCreateAccountState,
  );

  const resetFlow = () => {
    dispatch({ type: "resetFlow" });
  };

  const onContinue = async () => {
    if (state.isContinuing) {
      return;
    }

    dispatch({ type: "setIsContinuing", payload: true });
    const continueAction = resolveContinueAction({
      activeStep: state.activeStep,
      otpValues: state.otpValues,
      otpCode: state.otpCode,
      nameValues: state.nameValues,
      passwordValues: state.passwordValues,
    });

    if (continueAction.type === "otpErrors") {
      dispatch({ type: "setOtpErrors", payload: continueAction.errors });
      dispatch({ type: "setIsContinuing", payload: false });
      return;
    }

    if (continueAction.type === "otpCodeError") {
      dispatch({ type: "setOtpCodeError", payload: continueAction.error });
      dispatch({ type: "setIsContinuing", payload: false });
      return;
    }

    if (continueAction.type === "nameErrors") {
      dispatch({ type: "setNameErrors", payload: continueAction.errors });
      dispatch({ type: "setIsContinuing", payload: false });
      return;
    }

    if (continueAction.type === "passwordErrors") {
      dispatch({ type: "setPasswordErrors", payload: continueAction.errors });
      dispatch({ type: "setIsContinuing", payload: false });
      return;
    }

    if (continueAction.type === "openSuccessDialog") {
      dispatch({ type: "setPasswordErrors", payload: {} });
      await new Promise((resolve) => setTimeout(resolve, 420));
      dispatch({ type: "setSuccessDialogOpen", payload: true });
      dispatch({ type: "setIsContinuing", payload: false });
      return;
    }

    dispatch({ type: "clearValidationErrors" });
    dispatch({ type: "setActiveStep", payload: continueAction.nextStep });
    dispatch({ type: "setIsContinuing", payload: false });
  };

  const onBack = () => {
    dispatch({ type: "setActiveStep", payload: getBackStep(state.activeStep) });
  };

  const renderStepContent = () => {
    switch (state.activeStep) {
      case 0:
        return (
          <>
            <Typography sx={accountTypeHeadingSx}>
              <Box component="span" sx={{ display: "inline" }}>
                To join us tell us{" "}
                <Box component="span" sx={{ fontWeight: 700 }}>
                  what type of account
                </Box>
              </Box>
              <Box component="span" sx={{ display: "block" }}>
                you are opening
              </Box>
            </Typography>

            <Stack spacing={1.8}>
              <AccountTypeOption
                label="Personal"
                selected={state.selectedType === "personal"}
                icon={<Person2OutlinedIcon fontSize="small" />}
                onClick={() =>
                  dispatch({ type: "setSelectedType", payload: "personal" })
                }
              />
              <AccountTypeOption
                label="Business"
                selected={state.selectedType === "business"}
                icon={<WorkOutlineOutlinedIcon fontSize="small" />}
                onClick={() =>
                  dispatch({ type: "setSelectedType", payload: "business" })
                }
              />
            </Stack>
          </>
        );
      case 1:
        return (
          <OtpMobileStep
            values={state.otpValues}
            errors={state.otpErrors}
            onChange={(nextValues) => {
              dispatch({ type: "setOtpValues", payload: nextValues });
              dispatch({ type: "setOtpErrors", payload: {} });
            }}
          />
        );
      case 2:
        return (
          <OtpCodeStep
            otpCode={state.otpCode}
            otpError={state.otpCodeError}
            onChange={(nextValue) => {
              dispatch({ type: "setOtpCode", payload: nextValue });
              dispatch({ type: "setOtpCodeError", payload: undefined });
            }}
          />
        );
      case 3:
        return (
          <NameStep
            values={state.nameValues}
            errors={state.nameErrors}
            onChange={(nextValues) => {
              dispatch({ type: "setNameValues", payload: nextValues });
              dispatch({ type: "setNameErrors", payload: {} });
            }}
          />
        );
      case 4:
        return (
          <PasswordStep
            values={state.passwordValues}
            errors={state.passwordErrors}
            onChange={(nextValues) => {
              dispatch({ type: "setPasswordValues", payload: nextValues });
              dispatch({ type: "setPasswordErrors", payload: {} });
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Box sx={pageRootSx}>
      <Stack
        direction={{ xs: "column", lg: "row" }}
        spacing={{ xs: 3, lg: 0 }}
        sx={pageStackSx}
      >
        <Box sx={leftPanelSx}>
          <Box>
            <Typography sx={leftIntroTextSx}>Let&apos;s get started</Typography>
            <Typography sx={leftTitleTextSx}>Create your account</Typography>
            <Typography sx={leftSubtitleTextSx}>
              Follow the steps to create your account
            </Typography>
          </Box>

          <Box sx={illustrationBoxSx}>
            <IllustrationSvg />
          </Box>
        </Box>

        <Box sx={rightPanelSx}>
          <Box sx={progressTrackSx}>
            <Box
              sx={{
                height: "100%",
                borderRadius: "16px",
                bgcolor: "#1260FF",
                width: `${((state.activeStep + 1) / TOTAL_STEPS) * 100}%`,
                transition: "width 220ms ease",
              }}
            />
          </Box>

          <Paper elevation={0} sx={paperContainerSx}>
            <Box
              key={state.activeStep}
              sx={{
                animation: "stepContentFadeIn 220ms ease",
                "@keyframes stepContentFadeIn": {
                  from: { opacity: 0, transform: "translateY(8px)" },
                  to: { opacity: 1, transform: "translateY(0)" },
                },
              }}
            >
              {renderStepContent()}
            </Box>

            <Box sx={{ flexGrow: 1 }} />

            <Stack
              direction="row"
              spacing={{ xs: 1.25, sm: 2 }}
              sx={actionButtonsSx}
            >
              <StepActionButton
                label="Back"
                variant="outlined"
                onClick={onBack}
                disabled={state.activeStep === 0 || state.isContinuing}
              />
              <StepActionButton
                label="Continue"
                variant="contained"
                onClick={onContinue}
                loading={state.isContinuing}
              />
            </Stack>
          </Paper>
        </Box>
      </Stack>

      <AccountSuccessDialog
        open={state.isSuccessDialogOpen}
        onClose={() => dispatch({ type: "setSuccessDialogOpen", payload: false })}
        accountType={state.selectedType}
        fullName={[state.nameValues.firstName, state.nameValues.lastName]
          .filter(Boolean)
          .join(" ")}
        mobileNumber={state.otpValues.mobileNumber}
        onGoToDashboard={resetFlow}
      />
    </Box>
  );
}
