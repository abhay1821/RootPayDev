import {
  Box,
  FormControl,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import { FormTextField } from "../../../components/FormTextField";

export type OtpMobileValues = {
  countryCode: string;
  mobileNumber: string;
};

export type OtpMobileErrors = Partial<Record<keyof OtpMobileValues, string>>;

type OtpMobileStepProps = {
  values: OtpMobileValues;
  errors: OtpMobileErrors;
  onChange: (next: OtpMobileValues) => void;
};

export function OtpMobileStep({
  values,
  errors,
  onChange,
}: OtpMobileStepProps) {
  return (
    <>
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: { xs: "20px", sm: "22px", lg: "24px" },
          mb: { xs: "28px", sm: "40px", lg: "56px" },
          color: "text.primary",
        }}
      >
        OTP Verification
      </Typography>

      <Box>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "16px",
            color: "#97A4B5",
            mb: "7px",
          }}
        >
          Mobile Number
          <Box component="span" sx={{ color: "#FF7C52" }}>
            *
          </Box>
        </Typography>

        <Stack
          direction="row"
          spacing={{ xs: 1, sm: 3 }}
          sx={{ alignItems: "flex-start" }}
        >
          <FormControl sx={{ minWidth: 100 }}>
            <Select
              value={values.countryCode}
              displayEmpty
              error={Boolean(errors.countryCode)}
              onChange={(event) =>
                onChange({ ...values, countryCode: String(event.target.value) })
              }
              sx={{
                height: { xs: "56px", sm: "64px" },
                borderRadius: "14px",
                "& .MuiSelect-select": {
                  py: 0,
                  display: "flex",
                  alignItems: "center",
                },
              }}
            >
              <MenuItem value="+91">🇮🇳 +91</MenuItem>
              <MenuItem value="+1">🇺🇸 +1</MenuItem>
              <MenuItem value="+44">🇬🇧 +44</MenuItem>
            </Select>
            {errors.countryCode ? (
              <Typography
                sx={{ color: "#d32f2f", fontSize: "12px", mt: "6px" }}
              >
                {errors.countryCode}
              </Typography>
            ) : null}
          </FormControl>

          <FormTextField
            value={values.mobileNumber}
            placeholder="8343989239"
            error={Boolean(errors.mobileNumber)}
            helperText={errors.mobileNumber}
            onChange={(event) =>
              onChange({
                ...values,
                mobileNumber: event.target.value.replace(/\D/g, ""),
              })
            }
            width="100%"
            maxWidth="430px"
            inputBorderRadius="14px"
            containerSx={{ flexGrow: 1 }}
            textFieldSx={{
              "& .MuiOutlinedInput-root": {
                height: { xs: "56px", sm: "64px" },
              },
            }}
          />
        </Stack>
      </Box>
    </>
  );
}
