import { Stack, Typography } from "@mui/material";
import { FormTextField } from "../../../components/FormTextField";

export type NameValues = {
  firstName: string;
  lastName: string;
};

export type NameErrors = Partial<Record<keyof NameValues, string>>;

type NameStepProps = {
  values: NameValues;
  errors: NameErrors;
  onChange: (next: NameValues) => void;
};

export function NameStep({ values, errors, onChange }: NameStepProps) {
  return (
    <>
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: { xs: "20px", sm: "22px", lg: "24px" },
          mb: { xs: "28px", sm: "40px", lg: "56px" },
          color: "grey.500",
        }}
      >
        What is your name?
      </Typography>

      <Stack spacing={{ xs: "18px", sm: "24px" }}>
        <FormTextField
          label="First Name"
          labelSx={{ pl: { xs: "10px", sm: "5px" } }}
          value={values.firstName}
          placeholder="Oliver"
          error={Boolean(errors.firstName)}
          helperText={errors.firstName}
          onChange={(event) =>
            onChange({ ...values, firstName: event.target.value })
          }
        />

        <FormTextField
          label="Last Name"
          labelSx={{ pl: { xs: "10px", sm: "5px" } }}
          value={values.lastName}
          placeholder="Last Name"
          error={Boolean(errors.lastName)}
          helperText={errors.lastName}
          onChange={(event) =>
            onChange({ ...values, lastName: event.target.value })
          }
        />
      </Stack>
    </>
  );
}
