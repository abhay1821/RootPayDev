export const leftTextBaseSx = {
  letterSpacing: "0",
  color: "text.primary",
};

export const leftIntroTextSx = {
  ...leftTextBaseSx,
  fontWeight: 300,
  fontSize: "24px",
  lineHeight: "32px",
  mb: "16px",
};

export const leftTitleTextSx = {
  ...leftTextBaseSx,
  fontWeight: 700,
  fontSize: "48px",
  lineHeight: "54px",
  mb: "24px",
};

export const leftSubtitleTextSx = {
  ...leftTextBaseSx,
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "16px",
};

export const pageRootSx = {
  minHeight: "100vh",
  bgcolor: "background.default",
  borderTop: "14px solid #0D2341",
  px: { xs: 2, lg: 0 },
  py: { xs: 2, lg: 0 },
};

export const pageStackSx = {
  minHeight: "calc(100vh - 14px)",
  alignItems: "stretch",
};

export const leftPanelSx = {
  width: { xs: "100%", lg: "40%" },
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  pl: { xs: 0, lg: "80px" },
  pt: { xs: 0, lg: "91px" },
  pb: { xs: 0, lg: "80px" },
};

export const illustrationBoxSx = {
  mt: { xs: 2, lg: 0 },
  width: "100%",
  minHeight: 280,
  color: "#1A3353",
};

export const rightPanelSx = {
  width: { xs: "100%", lg: "60%" },
  display: "flex",
  flexDirection: "column",
  justifyContent: "stretch",
  alignItems: "stretch",
  pl: { xs: 0, lg: 0 },
  pr: { xs: 0, lg: "48px" },
  pt: { xs: 0, lg: "81px" },
  pb: { xs: 0, lg: "48px" },
};

export const progressTrackSx = {
  width: { xs: "90%", lg: "70%" },
  height: "5px",
  borderRadius: "16px",
  bgcolor: "#FFFFFF",
  border: "1px solid #BCD1FF",
  overflow: "hidden",
  boxSizing: "border-box",
  mb: "4px",
  ml: { xs: 0, lg: "64px" },
};

export const paperContainerSx = {
  width: "100%",
  p: { xs: 3, lg: 4 },
  pt: { xs: 3, lg: "44px" },
  pl: { xs: 3, lg: "64px" },
  pb: { xs: 3, lg: "56px" },
  borderRadius: "16px",
  border: "1px solid #EDF1F6",
  display: "flex",
  flexDirection: "column",
  minHeight: { xs: 560, lg: "calc(100vh - 14px - 81px - 48px)" },
  boxShadow: "0 12px 40px rgba(11, 35, 66, 0.08)",
};

export const accountTypeHeadingSx = {
  fontWeight: 400,
  fontSize: { xs: "20px", sm: "22px", lg: "24px" },
  lineHeight: "143%",
  letterSpacing: "-0.36px",
  mb: { xs: "28px", sm: "40px", lg: "56px" },
  color: "text.primary",
};

export const actionButtonsSx = {
  justifyContent: "center",
  width: { xs: "100%", lg: "70%" },
  mx: "auto",
};
