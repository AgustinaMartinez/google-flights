import { PersonOutlined } from "@mui/icons-material";
import { InputAdornment, TextField, type TextFieldProps } from "@mui/material";
import { useController, type Control } from "react-hook-form";
import type { FormValues } from "@/modules/Flights/models/schemas";

interface NumericInputProps extends Omit<TextFieldProps, "onChange"> {
  name: keyof FormValues;
  control: Control<FormValues>;
  min?: number;
  max?: number;
}

export const NumericInput = ({
  name,
  control,
  min = 1,
  max = 99,
  ...props
}: NumericInputProps) => {
  const {
    field: { value, onChange, ref },
    fieldState: { error },
  } = useController<FormValues, typeof name>({ name, control });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    if (inputValue === "") {
      onChange("");
      return;
    }

    // Allows only positive integers
    if (/^\d+$/.test(inputValue)) {
      const num = Number(inputValue);
      if (num >= min && num <= max) {
        onChange(inputValue);
      }
    }
  };

  return (
    <TextField
      {...props}
      inputRef={ref}
      variant="standard"
      value={value}
      onChange={handleChange}
      error={!!error}
      helperText={error?.message}
      sx={{ fontSize: "14px", mt: "-5px" }}
      slotProps={{
        input: {
          inputMode: "numeric",
          startAdornment: (
            <InputAdornment position="start">
              <PersonOutlined fontSize="small" />
            </InputAdornment>
          ),
        },
        htmlInput: {
          inputMode: "numeric",
          pattern: "[0-9]*",
        },
      }}
    />
  );
};
