import { createTheme } from "@mui/material";

export const appTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#075AFF" },
    background: { default: "#FAEFE6", paper: "#FFFFFF" },
    text: {
      primary: "#132C4A",
      secondary: "#4D5B70",
    },
    grey: {
      500: "#8292A1",
    },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily:
      '"Rubik", "Inter", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontSize: "3.25rem",
      fontWeight: 700,
      lineHeight: 1.1,
      letterSpacing: "-0.03em",
    },
    h3: { fontSize: "2.1rem", fontWeight: 700, lineHeight: 1.15 },
    body1: { fontSize: "1rem", lineHeight: 1.5 },
  },
});
