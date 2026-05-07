import { Box, Stack, TextField, Typography } from "@mui/material";
import { useRef, type KeyboardEvent } from "react";

type OtpCodeStepProps = {
  otpCode: string;
  otpError?: string;
  onChange: (value: string) => void;
};

export function OtpCodeStep({ otpCode, otpError, onChange }: OtpCodeStepProps) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length: 4 }, (_, index) => otpCode[index] ?? "");
  const otpRowWidth = { xs: "100%", sm: "472px" };

  const handleDigitChange = (index: number, rawValue: string) => {
    const next = rawValue.replace(/\D/g, "").slice(-1);
    const nextDigits = [...digits];
    nextDigits[index] = next;
    onChange(nextDigits.join(""));

    if (next && index < digits.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLDivElement>,
  ) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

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

      <Typography
        sx={{
          fontWeight: 400,
          fontSize: "14px",
          color: "#A0ACBC",
          mb: "10px",
        }}
      >
        An OTP has been sent to your mobile number
      </Typography>

      <Box sx={{ width: otpRowWidth }}>
        <Stack
          direction="row"
          spacing={{ xs: 2, sm: 7 }}
          sx={{ justifyContent: "space-between" }}
        >
          {digits.map((digit, index) => (
            <TextField
              key={index}
              value={digit}
              error={Boolean(otpError)}
              inputRef={(element) => {
                inputRefs.current[index] = element;
              }}
              onChange={(event) => {
                handleDigitChange(index, event.target.value);
              }}
              onKeyDown={(event) => {
                handleKeyDown(index, event);
              }}
              slotProps={{
                htmlInput: {
                  maxLength: 1,
                  inputMode: "numeric",
                },
              }}
              sx={{
                width: { xs: "64px", sm: "95px" },
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                },
                "& .MuiInputBase-input": {
                  textAlign: "center",
                  color: "#324B6A",
                  fontSize: "16px",
                  px: { xs: "18px", sm: "32px" },
                  py: { xs: "14px", sm: "23px" },
                },
              }}
            />
          ))}
        </Stack>
      </Box>

      {otpError ? (
        <Typography sx={{ color: "#d32f2f", fontSize: "12px", mt: "10px" }}>
          {otpError}
        </Typography>
      ) : null}

      <Box sx={{ width: otpRowWidth, mt: { xs: "16px", sm: "24px" } }}>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: { xs: "12px", sm: "14px" },
            color: "#4D5B70",
            textAlign: "right",
          }}
        >
          Did not receive OTP?{" "}
          <Box component="span" sx={{ color: "#0054FD", fontWeight: 600 }}>
            Resend OTP
          </Box>
        </Typography>
      </Box>
    </>
  );
}
