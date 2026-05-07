import { Button, CircularProgress } from "@mui/material";
import type { MouseEventHandler, ReactNode } from "react";

type StepActionButtonProps = {
  label: string;
  variant: "contained" | "outlined";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  loading?: boolean;
  children?: ReactNode;
};

export function StepActionButton({
  label,
  variant,
  onClick,
  disabled = false,
  loading = false,
}: StepActionButtonProps) {
  const isOutlined = variant === "outlined";

  return (
    <Button
      variant={variant}
      onClick={onClick}
      disabled={disabled || loading}
      disableElevation
      sx={{
        flex: 1,
        width: "100%",
        minWidth: 0,
        borderRadius: { xs: "24px", sm: "28px" },
        py: { xs: "12px", sm: "16px" },
        px: { xs: "18px", sm: "24px" },
        textTransform: "none",
        fontSize: "14px",
        fontWeight: isOutlined ? 600 : 700,
        borderWidth: "2px",
        borderStyle: "solid",
        borderColor: isOutlined ? "#D7DEE8" : "transparent",
        color: isOutlined ? "#2A4B78" : "#FFFFFF",
        transition:
          "filter 160ms ease, transform 120ms ease, box-shadow 160ms ease, border-color 160ms ease",
        "&:hover": isOutlined
          ? { borderWidth: "2px", borderColor: "#AAB7CA", bgcolor: "#F9FBFF" }
          : { filter: "brightness(1.06)" },
        "&:focus-visible": {
          outline: "3px solid rgba(18, 96, 255, 0.24)",
          outlineOffset: 2,
        },
        "&:active": { transform: "translateY(1px)" },
      }}
    >
      {loading ? <CircularProgress size={20} color="inherit" /> : label}
    </Button>
  );
}
