import { FlightCard } from "@/modules/Flights/components/FlightCard";
import { FlightSearchBar } from "@/modules/Flights/components/SearchBar";
import {
  buildPagination,
  formatItinerary,
} from "@/modules/Flights/helpers/formatData";
import type { FlightsData } from "@/modules/Flights/models/interfaces";
import {
  FLIGHT_ACTION_TYPES,
  flightsReducer,
  initialState,
  type FlightsState,
} from "@/modules/Flights/reducers/flights";
import { Box, Typography, Pagination } from "@mui/material";
import { useReducer } from "react";

type FlightType = "departure" | "return";

export default function Flights() {
  const [state, dispatch] = useReducer(flightsReducer, initialState);

  const {
    flightsData,
    selectedDeparture,
    selectedReturn,
    returnFlights,
    currentPage,
    error,
  } = state;

  const { paginatedFlights, totalPages } = buildPagination(
    flightsData?.departureFlights,
    currentPage
  );

  const handlePageChange = (_e: React.ChangeEvent<unknown>, value: number) => {
    dispatch({ type: FLIGHT_ACTION_TYPES.SET_PAGE, payload: value });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectFlight = (
    flight: FlightsState["selectedDeparture"],
    flightType: FlightType
  ) => {
    if (!flightsData) return;

    if (flightType === "departure") {
      // It deselectes the departure flight if it's already selected
      if (selectedDeparture?.id === flight?.id) {
        dispatch({ type: FLIGHT_ACTION_TYPES.DESELECT_DEPARTURE });
        return;
      }

      dispatch({
        type: FLIGHT_ACTION_TYPES.SELECT_DEPARTURE,
        payload: flight!,
      });

      const returnFlightsList = formatItinerary(
        flightsData.allItineraries,
        1,
        flight?.id
      );

      dispatch({
        type: FLIGHT_ACTION_TYPES.SET_RETURN_FLIGHTS,
        payload: returnFlightsList,
      });
    } else {
      // It deselectes the return flight if it's already selected
      if (selectedReturn?.id === flight?.id) {
        dispatch({ type: FLIGHT_ACTION_TYPES.DESELECT_RETURN });
      } else {
        dispatch({ type: FLIGHT_ACTION_TYPES.SELECT_RETURN, payload: flight! });
      }
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1280px",
        paddingX: {
          xs: "0px",
          sm: "20px",
          md: "10px",
        },
      }}
    >
      <img
        src="https://www.gstatic.com/travel-frontend/animation/hero/flights_nc_dark_theme_4.svg"
        alt="Portada"
        width={"100%"}
        loading="lazy"
      />
      <Typography
        variant="h2"
        component="h2"
        letterSpacing={-2}
        sx={{
          fontSize: {
            xs: "36px",
            sm: "50px",
            md: "60px",
          },
          marginTop: {
            xs: "-20px",
            sm: "-50px",
            md: "-60px",
          },
          marginBottom: {
            xs: "15px",
            sm: "25px",
            md: "40px",
          },
          fontWeight: {
            xs: 400,
            sm: 400,
            md: 500,
          },
        }}
      >
        Flights
      </Typography>

      <FlightSearchBar
        onFlightsResults={(res) =>
          dispatch({ type: FLIGHT_ACTION_TYPES.SET_FLIGHTS_DATA, payload: res })
        }
        onFlightsResultsError={(err) =>
          dispatch({ type: FLIGHT_ACTION_TYPES.SET_ERROR, payload: err })
        }
      />

      {error ? (
        <p style={{ marginTop: "30px" }}>
          Ups! There's an error, please try again later.
        </p>
      ) : null}

      <Box
        sx={{
          marginTop: 6,
          paddingX: {
            xs: "20px",
            sm: "0px",
            md: "0px",
          },
        }}
      >
        {!selectedDeparture &&
          !selectedReturn &&
          paginatedFlights?.length > 0 && (
            <>
              {paginatedFlights?.map((flight, index) => (
                <FlightCard
                  key={index}
                  flight={flight}
                  selected={false}
                  onSelect={() => handleSelectFlight(flight, "departure")}
                />
              ))}
            </>
          )}

        {selectedDeparture && (
          <>
            <FlightCard
              flight={selectedDeparture}
              selected
              onSelect={() =>
                handleSelectFlight(selectedDeparture, "departure")
              }
            />

            {selectedReturn ? (
              <FlightCard
                flight={selectedReturn}
                selected
                onSelect={() => handleSelectFlight(selectedReturn, "return")}
              />
            ) : (
              <>
                <Typography variant="h5" mt={4} mb={2}>
                  Select your return flight
                </Typography>
                {returnFlights?.map((flight, index) => {
                  const isSelected =
                    (selectedReturn as FlightsData | undefined)?.id ===
                    flight.id;

                  return (
                    <FlightCard
                      key={index}
                      flight={flight}
                      selected={isSelected}
                      onSelect={() => handleSelectFlight(flight, "return")}
                    />
                  );
                })}
              </>
            )}
          </>
        )}

        {flightsData && flightsData.departureFlights?.length === 0 && (
          <p>Results not found</p>
        )}
      </Box>

      {!selectedDeparture &&
        flightsData?.departureFlights &&
        flightsData?.departureFlights?.length > 0 && (
          <Box sx={{ display: "flex", justifyContent: "center", marginY: 4 }}>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={handlePageChange}
              color="primary"
              shape="rounded"
            />
          </Box>
        )}
    </Box>
  );
}
