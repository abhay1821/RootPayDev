import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import GppGoodOutlinedIcon from "@mui/icons-material/GppGoodOutlined";
import { Dialog, Stack, Typography } from "@mui/material";
import { StepActionButton } from "./StepActionButton";
import type { AccountType } from "../types/account";

type AccountSuccessDialogProps = {
  open: boolean;
  onClose: () => void;
  accountType: AccountType;
  fullName: string;
  mobileNumber: string;
  email?: string;
  onGoToDashboard?: () => void;
};

type SummaryRow = {
  label: string;
  value: string;
};

const summaryRowSx = {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  gap: { xs: "16px", sm: "8px" },
} as const;

export function AccountSuccessDialog({
  open,
  onClose,
  accountType,
  fullName,
  mobileNumber,
  email = "jo••••@example.com",
  onGoToDashboard,
}: AccountSuccessDialogProps) {
  const rows: SummaryRow[] = [
    {
      label: "Account Type",
      value: accountType === "personal" ? "Personal" : "Business",
    },
    { label: "Email", value: email },
    { label: "Name", value: fullName || "-" },
    { label: "Mobile Number", value: mobileNumber || "-" },
  ];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      slotProps={{
        paper: {
          sx: {
            width: { xs: "calc(100% - 24px)", sm: "100%" },
            maxWidth: { xs: "unset", sm: "520px" },
            borderRadius: "16px",
            p: { xs: "20px", sm: "32px" },
            m: { xs: "12px", sm: "32px" },
          },
        },
        backdrop: {
          sx: {
            backgroundColor: "rgba(13, 24, 45, 0.6)",
          },
        },
      }}
    >
      <Stack sx={{ alignItems: "center" }}>
        <CheckCircleOutlineRoundedIcon
          sx={{ color: "#4E5CD3", fontSize: { xs: "40px", sm: "46px" } }}
        />
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: { xs: "20px", sm: "24px" },
            lineHeight: { xs: "28px", sm: "32px" },
            color: "#1F2937",
            mt: "8px",
            textAlign: "center",
          }}
        >
          You&apos;re all set!
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "14px",
            lineHeight: "20px",
            color: "#565656",
            mt: "8px",
            textAlign: "center",
          }}
        >
          Here&apos;s a quick summary of your account details
        </Typography>

        <Stack
          spacing={{ xs: "16px", sm: "8px" }}
          sx={{
            width: "100%",
            borderRadius: "24px",
            p: { xs: "16px", sm: "24px" },
            bgcolor: "#F5F5F5",
            mt: "16px",
          }}
        >
          {rows.map((row) => (
            <Stack
              key={row.label}
              sx={{
                ...summaryRowSx,
              }}
            >
              <Typography
                sx={{ fontSize: { xs: "13px", sm: "14px" }, color: "#717680" }}
              >
                {row.label}
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: "13px", sm: "14px" },
                  fontWeight: 500,
                  color: "#1F2937",
                  textAlign: { xs: "left", sm: "right" },
                  wordBreak: "break-word",
                }}
              >
                {row.value}
              </Typography>
            </Stack>
          ))}
        </Stack>

        <Stack
          sx={{
            mt: "24px",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            gap: "8px",
          }}
        >
          <GppGoodOutlinedIcon sx={{ fontSize: "14px", color: "#047647" }} />
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              lineHeight: "20px",
              color: "#565656",
              textAlign: { xs: "center", sm: "left" },
            }}
          >
            Your account is secured with bank-grade security
          </Typography>
        </Stack>

        <Stack sx={{ mt: "32px", width: "100%" }}>
          <StepActionButton
            label="Go To Dashboard"
            variant="contained"
            onClick={onGoToDashboard}
          />
        </Stack>
      </Stack>
    </Dialog>
  );
}
