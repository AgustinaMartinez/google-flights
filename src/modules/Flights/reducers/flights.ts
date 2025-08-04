import type { FlightsData, FlightsDataResponse } from "@/modules/Flights/models/interfaces";

export interface FlightsState {
  flightsData?: FlightsDataResponse;
  selectedDeparture?: FlightsData;
  selectedReturn?: FlightsData;
  returnFlights?: FlightsData[];
  currentPage: number;
  error: boolean;
};

export const FLIGHT_ACTION_TYPES = {
  SET_FLIGHTS_DATA: "SET_FLIGHTS_DATA",
  SET_ERROR: "SET_ERROR",
  SELECT_DEPARTURE: "SELECT_DEPARTURE",
  DESELECT_DEPARTURE: "DESELECT_DEPARTURE",
  SELECT_RETURN: "SELECT_RETURN",
  DESELECT_RETURN: "DESELECT_RETURN",
  SET_RETURN_FLIGHTS: "SET_RETURN_FLIGHTS",
  SET_PAGE: "SET_PAGE",
} as const;

type FlightsAction =
  | { type: typeof FLIGHT_ACTION_TYPES.SET_FLIGHTS_DATA; payload: FlightsDataResponse }
  | { type: typeof FLIGHT_ACTION_TYPES.SET_ERROR; payload: boolean }
  | { type: typeof FLIGHT_ACTION_TYPES.SELECT_DEPARTURE; payload: FlightsData }
  | { type: typeof FLIGHT_ACTION_TYPES.DESELECT_DEPARTURE }
  | { type: typeof FLIGHT_ACTION_TYPES.SELECT_RETURN; payload: FlightsData }
  | { type: typeof FLIGHT_ACTION_TYPES.DESELECT_RETURN }
  | { type: typeof FLIGHT_ACTION_TYPES.SET_RETURN_FLIGHTS; payload: FlightsData[] }
  | { type: typeof FLIGHT_ACTION_TYPES.SET_PAGE; payload: number };

export const initialState: FlightsState = {
  flightsData: undefined,
  selectedDeparture: undefined,
  selectedReturn: undefined,
  returnFlights: undefined,
  currentPage: 1,
  error: false,
};

export function flightsReducer(state: FlightsState, action: FlightsAction): FlightsState {
  switch (action.type) {
    case "SET_FLIGHTS_DATA":
      return { ...state, flightsData: action.payload, error: false };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    case "SELECT_DEPARTURE":
      return {
        ...state,
        selectedDeparture: action.payload,
        selectedReturn: undefined,
        returnFlights: undefined,
      };
    case "DESELECT_DEPARTURE":
      return {
        ...state,
        selectedDeparture: undefined,
        selectedReturn: undefined,
        returnFlights: undefined,
      };
    case "SELECT_RETURN":
      return { ...state, selectedReturn: action.payload };
    case "DESELECT_RETURN":
      return { ...state, selectedReturn: undefined };
    case "SET_RETURN_FLIGHTS":
      return { ...state, returnFlights: action.payload };
    case "SET_PAGE":
      return { ...state, currentPage: action.payload };
    default:
      return state;
  }
}
