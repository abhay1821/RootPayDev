import { CssBaseline, ThemeProvider } from "@mui/material";
import { CreateAccountPage } from "./pages/createAccount/CreateAccountPage";
import { appTheme } from "./theme/appTheme";

function App() {
  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <CreateAccountPage />
    </ThemeProvider>
  );
}

export default App;
