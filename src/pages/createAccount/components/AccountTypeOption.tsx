import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import { Box, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";

type AccountTypeOptionProps = {
  label: string;
  selected: boolean;
  icon: ReactNode;
  onClick: () => void;
};

export function AccountTypeOption({
  label,
  selected,
  icon,
  onClick,
}: AccountTypeOptionProps) {
  const selectedColor = "#0054FD";

  return (
    <Box
      component="button"
      type="button"
      onClick={onClick}
      sx={{
        width: { xs: "100%", sm: "80%" },
        borderRadius: "16px",
        border: selected ? `1.8px solid ${selectedColor}` : "1px solid #DCE4EE",
        bgcolor: "#FFFFFF",
        py: { xs: "16px", sm: "24px" },
        pl: { xs: "18px", sm: "32px" },
        pr: { xs: "16px", sm: "24px" },
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        cursor: "pointer",
        transition: "all 180ms ease",
        "&:hover": {
          borderColor: selectedColor,
          boxShadow: "0 4px 16px rgba(18, 96, 255, 0.12)",
        },
        "&:focus-visible": {
          outline: "3px solid rgba(18, 96, 255, 0.25)",
          outlineOffset: 1,
        },
        "&:active": {
          transform: "translateY(1px)",
        },
      }}
    >
      <Stack direction="row" spacing={{ xs: 2, sm: 3 }} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            color: selected ? selectedColor : "#263B5A",
            display: "grid",
            placeItems: "center",
            transition: "color 160ms ease",
          }}
        >
          {icon}
        </Box>
        <Typography
          sx={{
            fontWeight: selected ? 700 : 600,
            color: selected ? selectedColor : "#1A2D4A",
            fontSize: "0.97rem",
          }}
        >
          {label}
        </Typography>
      </Stack>
      <Box
        sx={{
          minWidth: 20,
          display: "grid",
          placeItems: "center",
          opacity: selected ? 1 : 0,
          transform: selected ? "scale(1)" : "scale(0.85)",
          transition: "opacity 160ms ease, transform 160ms ease",
        }}
      >
        <CheckCircleRoundedIcon sx={{ color: selectedColor, fontSize: 28 }} />
      </Box>
    </Box>
  );
}
