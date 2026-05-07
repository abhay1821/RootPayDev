import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { IconButton, InputAdornment, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { FormTextField } from "../../../components/FormTextField";

export type PasswordValues = {
  password: string;
  confirmPassword: string;
};

export type PasswordErrors = Partial<Record<keyof PasswordValues, string>>;

type PasswordStepProps = {
  values: PasswordValues;
  errors: PasswordErrors;
  onChange: (next: PasswordValues) => void;
};

export function PasswordStep({ values, errors, onChange }: PasswordStepProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <>
      <Typography
        sx={{
          fontWeight: 500,
          fontSize: { xs: "20px", sm: "22px", lg: "24px" },
          mb: { xs: "28px", sm: "40px", lg: "56px" },
          color: "text.primary",
        }}
      >
        Create Password for your account
      </Typography>

      <Stack spacing={{ xs: "18px", sm: "24px" }}>
        <FormTextField
          label="Enter new password"
          labelSx={{ pl: { xs: "10px", sm: "5px" } }}
          type={showPassword ? "text" : "password"}
          value={values.password}
          placeholder="Enter new password"
          error={Boolean(errors.password)}
          helperText={errors.password ?? "Must be atleast 6 characters"}
          onChange={(event) =>
            onChange({ ...values, password: event.target.value })
          }
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    edge="end"
                    onClick={() => setShowPassword((previous) => !previous)}
                    aria-label="toggle password visibility"
                  >
                    {showPassword ? (
                      <VisibilityOutlinedIcon />
                    ) : (
                      <VisibilityOffOutlinedIcon />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <FormTextField
          label="Confirm password"
          labelSx={{ pl: { xs: "10px", sm: "5px" } }}
          type={showConfirmPassword ? "text" : "password"}
          value={values.confirmPassword}
          placeholder="Confirm password"
          error={Boolean(errors.confirmPassword)}
          helperText={errors.confirmPassword ?? "Both passwords must match"}
          onChange={(event) =>
            onChange({ ...values, confirmPassword: event.target.value })
          }
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    edge="end"
                    onClick={() =>
                      setShowConfirmPassword((previous) => !previous)
                    }
                    aria-label="toggle confirm password visibility"
                  >
                    {showConfirmPassword ? (
                      <VisibilityOutlinedIcon />
                    ) : (
                      <VisibilityOffOutlinedIcon />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
      </Stack>
    </>
  );
}
