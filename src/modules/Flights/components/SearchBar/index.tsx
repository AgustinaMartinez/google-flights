import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useForm, useController } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import dayjs from "dayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Box, Button, IconButton, Select, MenuItem } from "@mui/material";
import {
  SwapHoriz,
  SyncAlt,
  SearchOutlined,
  RadioButtonUncheckedRounded,
  ArrowRightAlt,
  Check,
  LocationOnOutlined,
} from "@mui/icons-material";
import type {
  FlightsDataResponse,
  SkyScrapperAirport,
} from "@/modules/Flights/models/interfaces";
import { AirportSelect } from "@/modules/Flights/components/AirportSelect";
import { NumericInput } from "@/modules/Flights/components/NumericInput";
import {
  formValuesSchema,
  type FormValues,
  type SearchFlightsParams,
} from "@/modules/Flights/models/schemas";
import { useFlights } from "@/modules/Flights/hooks/useFlights";

const FLIGHT_TYPES_OPTIONS = [
  {
    label: "Round trip",
    value: "round_trip",
    icon: <SyncAlt fontSize="small" sx={{ marginRight: "5px" }} />,
  },
  {
    label: "One way",
    value: "one_way",
    icon: <ArrowRightAlt fontSize="small" sx={{ marginRight: "5px" }} />,
  },
];

const CABIN_CLASS_OPTIONS = [
  {
    label: "Economy",
    value: "economy",
  },
  {
    label: "Premium Economy",
    value: "premium_economy",
  },
  {
    label: "Business",
    value: "business",
  },
  {
    label: "First",
    value: "first",
  },
];

interface FlightSearchBarProps {
  onFlightsResults: (flights: FlightsDataResponse) => void;
  onFlightsResultsError: (error: boolean) => void;
}

export const FlightSearchBar = ({
  onFlightsResults,
  onFlightsResultsError,
}: FlightSearchBarProps) => {
  const queryClient = useQueryClient();
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formValuesSchema),
    defaultValues: {
      flightType: "round_trip",
      cabinClass: "economy",
      adults: "1",
      originAirport: undefined,
      destinationAirport: undefined,
      date: undefined,
      returnDate: undefined,
    },
  });

  const { fetchFlights, loading } = useFlights();

  const [originAirport, setOriginAirport] = useState<SkyScrapperAirport | null>(
    null
  );
  const [destinationAirport, setDestinationAirport] =
    useState<SkyScrapperAirport | null>(null);
  const [originInput, setOriginInput] = useState<string>("");
  const [destinationInput, setDestinationInput] = useState<string>("");
  const [isSwapping, setIsSwapping] = useState<boolean>(false);

  const { field: flightTypeField } = useController({
    name: "flightType",
    control,
  });

  const { field: cabinClassField } = useController({
    name: "cabinClass",
    control,
  });

  const {
    field: dateField,
    fieldState: { error: dateError },
  } = useController({
    name: "date",
    control,
  });

  const {
    field: returnDateField,
    fieldState: { error: returnDateError },
  } = useController({ name: "returnDate", control });

  const onSubmit = async (data: FormValues) => {
    const formattedDate = data.date!.format("YYYY-MM-DD");
    const formattedReturnDate = data.returnDate?.format("YYYY-MM-DD");

    const params: SearchFlightsParams = {
      originSkyId: data.originAirport?.skyId as string,
      originEntityId: data.originAirport?.entityId as string,
      destinationSkyId: data.destinationAirport?.skyId as string,
      destinationEntityId: data.destinationAirport?.entityId as string,
      date: formattedDate,
      ...(data.returnDate && { returnDate: formattedReturnDate }),
      ...(data.cabinClass && { cabinClass: data.cabinClass }),
      ...(data.adults && { adults: data.adults }),
    };

    const response = await fetchFlights(params);
    if (!response) {
      onFlightsResultsError(true);
      return;
    }

    onFlightsResults(response);
    onFlightsResultsError(false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Box
        sx={{
          backgroundColor: {
            xs: "#202124",
            sm: "#2f2f2f",
            md: "#2f2f2f",
          },
          borderRadius: "12px",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          gap: 1,
          fontFamily: "Roboto",
          color: "white",
          boxShadow: {
            xs: "0 2px 2px 0 rgba(0,0,0,.3),0 2px 6px -6px rgba(0,0,0,.15)",
            sm: "0 1px 3px 0 rgba(0, 0, 0, .3), 0 4px 8px 3px rgba(0, 0, 0, .15)",
            md: "0 1px 3px 0 rgba(0, 0, 0, .3), 0 4px 8px 3px rgba(0, 0, 0, .15)",
          },
          position: "relative",
        }}
      >
        <Box sx={{ display: "flex", gap: 3, alignItems: "center", mb: 1 }}>
          <Select
            {...flightTypeField}
            renderValue={() =>
              FLIGHT_TYPES_OPTIONS.find(
                (opt) => opt.value === flightTypeField.value
              )?.label
            }
            size="small"
            startAdornment={
              FLIGHT_TYPES_OPTIONS.find(
                (opt) => opt.value === flightTypeField.value
              )?.icon
            }
            variant="standard"
            sx={{
              fontSize: "14px",
              color: "#bdc1c6",
              border: "none",
              outline: "none",
              display: "flex",
              alignItems: "center",
            }}
          >
            {FLIGHT_TYPES_OPTIONS.map((option) => (
              <MenuItem
                key={option.value}
                value={option.value}
                sx={{ padding: "12px" }}
              >
                {option.value === flightTypeField.value && (
                  <Check
                    fontSize="small"
                    sx={{ color: "#bdc1c6", mr: "8px" }}
                  />
                )}
                {option.label}
              </MenuItem>
            ))}
          </Select>

          <NumericInput name="adults" control={control} />

          <Select
            {...cabinClassField}
            renderValue={() =>
              CABIN_CLASS_OPTIONS.find(
                (opt) => opt.value === cabinClassField.value
              )?.label
            }
            size="small"
            variant="standard"
            sx={{
              fontSize: "14px",
              color: "#bdc1c6",
              border: "none",
              outline: "none",
              display: "flex",
              alignItems: "center",
            }}
          >
            {CABIN_CLASS_OPTIONS.map((option) => (
              <MenuItem
                key={option.value}
                value={option.value}
                sx={{ padding: "12px" }}
              >
                {option.value === cabinClassField.value && (
                  <Check
                    fontSize="small"
                    sx={{ color: "#bdc1c6", mr: "8px" }}
                  />
                )}
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexWrap: "wrap",
            flexDirection: {
              xs: "column",
              sm: "column",
              md: "row",
            },
            "& > *": {
              flex: {
                xs: "1 1 100%",
                sm: "1 1 100%",
                md: "1 1 0",
              },
            },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "start" }}>
            <AirportSelect
              name="originAirport"
              control={control}
              placeholder="Where from?"
              icon={<RadioButtonUncheckedRounded sx={{ fontSize: "14px" }} />}
            />

            <IconButton
              aria-label="Swap origin and destination"
              onClick={() => {
                setIsSwapping(true);
                setTimeout(() => setIsSwapping(false), 300);

                // Exchange airports
                setOriginAirport(destinationAirport);
                setDestinationAirport(originAirport);

                // Exchange input texts
                setOriginInput(destinationInput);
                setDestinationInput(originInput);
                queryClient.invalidateQueries({ queryKey: ["airports"] });
              }}
              sx={{
                marginTop: "6px",
                color: "white",
                transition: "transform 0.5s ease",
                transform: isSwapping ? "rotate(180deg)" : "rotate(0deg)",
              }}
            >
              <SwapHoriz width={40} />
            </IconButton>

            <AirportSelect
              name="destinationAirport"
              control={control}
              placeholder="Where to?"
              icon={<LocationOnOutlined sx={{ fontSize: "20px" }} />}
            />
          </Box>

          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              {...dateField}
              label="Departure"
              disablePast
              slotProps={{
                textField: {
                  variant: "outlined",
                  fullWidth: true,
                  error: !!dateError,
                  helperText: dateError?.message,
                },
              }}
            />
          </LocalizationProvider>

          {watch("flightType") === "round_trip" && (
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                {...returnDateField}
                label="Return"
                minDate={dayjs(watch("date"))}
                disablePast
                slotProps={{
                  textField: {
                    variant: "outlined",
                    fullWidth: true,
                    error: !!errors.returnDate,
                    helperText: returnDateError?.message,
                  },
                }}
              />
            </LocalizationProvider>
          )}
        </Box>

        <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
          <Button
            type="submit"
            variant="contained"
            loading={loading}
            sx={{
              display: "flex",
              gap: 1,
              borderRadius: "20px",
              backgroundColor: "#8ab4f8",
              color: "#202124",
              textTransform: "none",
              px: 2,
              fontSize: "14px",
              position: "absolute",
            }}
          >
            <SearchOutlined fontSize="medium" />
            <span>Search</span>
          </Button>
        </Box>
      </Box>
    </form>
  );
};
