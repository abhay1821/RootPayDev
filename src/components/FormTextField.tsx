import {
  Box,
  TextField,
  Typography,
  type SxProps,
  type TextFieldProps,
  type Theme,
} from "@mui/material";
import type { ReactNode } from "react";

type FormTextFieldProps = Omit<TextFieldProps, "label"> & {
  label?: ReactNode;
  required?: boolean;
  containerSx?: SxProps<Theme>;
  labelSx?: SxProps<Theme>;
  textFieldSx?: SxProps<Theme>;
  width?: string | number;
  maxWidth?: string | number;
  inputHeight?: string | number;
  inputBorderRadius?: string | number;
  helperTextColor?: string;
};

export function FormTextField({
  label,
  required = false,
  containerSx,
  labelSx,
  textFieldSx,
  width = "100%",
  maxWidth = "724px",
  inputHeight = "56px",
  inputBorderRadius = "12px",
  helperTextColor = "#8292A1",
  error = false,
  ...textFieldProps
}: FormTextFieldProps) {
  return (
    <Box sx={containerSx}>
      {label ? (
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: { xs: "14px", sm: "16px", lg: "18px" },
            lineHeight: "100%",
            color: "#8292A1",
            mb: "12px",
            ...labelSx,
          }}
        >
          {label}
          {required ? (
            <Box component="span" sx={{ color: "#FF7C52" }}>
              *
            </Box>
          ) : null}
        </Typography>
      ) : null}

      <TextField
        {...textFieldProps}
        error={error}
        sx={{
          width,
          maxWidth,
          "& .MuiOutlinedInput-root": {
            minHeight: inputHeight,
            borderRadius: inputBorderRadius,
            transition: "box-shadow 160ms ease, border-color 160ms ease",
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#1260FF",
              borderWidth: "1px",
            },
            "&.Mui-focused": {
              boxShadow: "0 0 0 3px rgba(18, 96, 255, 0.14)",
            },
          },
          "& .MuiOutlinedInput-input": {
            px: { xs: "16px", sm: "23px" },
            py: { xs: "16px", sm: "23px" },
            boxSizing: "border-box",
          },
          "& .MuiInputBase-input::placeholder": {
            color: "#BFC9D6",
            opacity: 1,
          },
          "& .MuiFormHelperText-root": {
            mt: "6px",
            color: error ? "#d32f2f" : helperTextColor,
          },
          ...textFieldSx,
        }}
      />
    </Box>
  );
}
