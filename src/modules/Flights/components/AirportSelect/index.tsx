import { useMemo, useState, useEffect } from "react";
import {
  Autocomplete,
  CircularProgress,
  TextField,
  Typography,
  Box,
} from "@mui/material";
import { useController, type Control } from "react-hook-form";
import { Flight, PlaceOutlined } from "@mui/icons-material";
import { useAirportSearch } from "@/modules/Flights/hooks/useAirportSearch";
import type { SkyScrapperAirport } from "@/modules/Flights/models/interfaces";
import type { FormValues } from "@/modules/Flights/models/schemas";
import { useDebounce } from "@/shared/hooks/useDebounce";

type AirportFieldName = "originAirport" | "destinationAirport";

interface AirportSelectProps {
  name: AirportFieldName;
  control: Control<FormValues>;
  placeholder: string;
  icon: React.ReactNode;
}

export const AirportSelect = ({
  name,
  control,
  placeholder,
  icon,
}: AirportSelectProps) => {
  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController<FormValues, typeof name>({
    name,
    control,
  });

  const [inputValue, setInputValue] = useState<string>("");

  useEffect(() => {
    if (value?.presentation?.suggestionTitle) {
      setInputValue(value.presentation.suggestionTitle);
    }
  }, [value]);

  const debouncedInput = useDebounce(inputValue, 500);
  const { data: airportsResponse, isLoading } =
    useAirportSearch(debouncedInput);

  const groupedOptions = useMemo(() => {
    if (!airportsResponse?.data) return [];

    const groupedMap: Record<string, SkyScrapperAirport[]> = {};
    airportsResponse.data.forEach((airport) => {
      const group = airport.presentation.subtitle;
      if (!groupedMap[group]) groupedMap[group] = [];
      groupedMap[group].push(airport);
    });

    return Object.entries(groupedMap).map(([label, options]) => ({
      label,
      options,
    }));
  }, [airportsResponse]);

  return (
    <Autocomplete
      fullWidth
      options={groupedOptions.flatMap((g) => g.options)}
      groupBy={(option) => option.presentation.subtitle}
      getOptionLabel={(option) => option.presentation.suggestionTitle}
      isOptionEqualToValue={(option, value) =>
        option.skyId === value.skyId && option.entityId === value.entityId
      }
      loading={isLoading}
      loadingText="Searching locations..."
      noOptionsText="No matching locations found"
      value={value || null}
      onChange={(_, newValue) => {
        onChange(newValue);
        setInputValue(newValue?.presentation.suggestionTitle || "");
      }}
      inputValue={inputValue}
      onInputChange={(_, newVal, reason) => {
        if (reason === "input") {
          setInputValue(newVal);
        } else if (reason === "clear") {
          setInputValue("");
          onChange(null);
        }
      }}
      renderGroup={(params) => (
        <li key={params.key}>
          <Box display="flex" alignItems="center" paddingLeft={2}>
            <PlaceOutlined />
            <Typography
              textAlign="left"
              variant="subtitle2"
              sx={{ fontWeight: "bold", pl: 2, pt: 1, pb: 0.5 }}
            >
              {params.group}
            </Typography>
          </Box>
          <ul style={{ paddingLeft: 0 }}>{params.children}</ul>
        </li>
      )}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder={placeholder}
          variant="outlined"
          error={!!error}
          helperText={error?.message}
          sx={{
            borderRadius: 2,
            input: {
              color: "white",
              padding: "12px 14px",
            },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#555",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#888",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#90caf9",
            },
          }}
          slotProps={{
            input: {
              ...params.InputProps,
              startAdornment: (
                <>
                  {icon && (
                    <Box sx={{ color: "white", mr: 1, display: "flex" }}>
                      {icon}
                    </Box>
                  )}
                  {params.InputProps.startAdornment}
                </>
              ),
              endAdornment: (
                <>
                  {isLoading && <CircularProgress color="inherit" size={20} />}
                  {params.InputProps.endAdornment}
                </>
              ),
            },
          }}
        />
      )}
      renderOption={(props, option) => (
        <Box
          component="li"
          {...props}
          key={option.skyId}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            paddingLeft: 4,
          }}
        >
          <Flight />
          <Box textAlign="left">
            <Typography fontWeight="bold">{option.skyId}</Typography>
            <Typography variant="body2" color="text.secondary">
              {option.presentation.suggestionTitle}
            </Typography>
          </Box>
        </Box>
      )}
    />
  );
};
