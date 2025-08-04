import { buildQueryString } from "@/modules/Flights/helpers/datetime";
import type { SearchFlightsResponse, SearchIncompleteResponse, SkyScrapperAirportResponse } from "@/modules/Flights/models/interfaces";
import type { SearchFlightsParams } from "@/modules/Flights/models/schemas";
import config from "@/shared/config/constants";

export const fetchFlightsIncomplete = async (params: SearchFlightsParams): Promise<string | undefined> => {  
  try {
    const encodedParams = {
      ...params,
      returnDate: params.returnDate ? encodeURIComponent(params.returnDate) : undefined,
      cabinClass: params.cabinClass ? encodeURIComponent(params.cabinClass) : undefined,
      adults: params.adults ? encodeURIComponent(params.adults.toString()) : undefined,
    };
    const queryString = buildQueryString(encodedParams);
    const url = `${config.RAPID_API.BASE_URL}/api/v2/flights/searchFlights?${queryString}`;    
    const response = await fetch(url, { headers: config.RAPID_API.HEADERS });
    const result: SearchFlightsResponse = await response.json();    
    return result.data.context.sessionId;
  } catch (error) {
    console.error("FLIGHTS SERVICE - fetchFlightsIncomplete", error);
    return;
  }
};

export const fetchAirports = async (query: string): Promise<SkyScrapperAirportResponse | undefined> => {
  try {
    const url = `${config.RAPID_API.BASE_URL}/api/v1/flights/searchAirport?query=${encodeURIComponent(query)}`;
    const response = await fetch(url, {
      headers: config.RAPID_API.HEADERS,
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("FLIGHTS SERVICE - fetchAirports", error);
    return;
  }
};

export const fetchFlightsComplete = async (sessionId: string): Promise<SearchIncompleteResponse | undefined> => {
  try {
    const url = `${config.RAPID_API.BASE_URL}/api/v2/flights/searchIncomplete?sessionId=${encodeURIComponent(sessionId)}`;
    const response = await fetch(url, {
      headers: config.RAPID_API.HEADERS,
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("FLIGHTS SERVICE - fetchFlightsComplete", error);
    return;
  }
};