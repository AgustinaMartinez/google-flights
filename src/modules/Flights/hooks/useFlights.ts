import { useState } from "react";
import {
  fetchFlightsIncomplete,
  fetchFlightsComplete,
} from "@/modules/Flights/services/flights.service";
import type { SearchFlightsParams } from "@/modules/Flights/models/schemas";
import type {
  FlightsDataResponse,
  Itinerary,
} from "@/modules/Flights/models/interfaces";
import { formatItinerary } from "@/modules/Flights/helpers/formatData";

export const useFlights = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchFlights = async (
    params: SearchFlightsParams
  ): Promise<FlightsDataResponse | null> => {
    try {
      setLoading(true);
      setError(null);

      const sessionId = await fetchFlightsIncomplete(params);
      if (!sessionId) throw new Error("No sessionId received");

      const completeResponse = await fetchFlightsComplete(sessionId);
            
      const itineraries: Itinerary[] =
        completeResponse?.data?.itineraries.length ? completeResponse.data.itineraries : [];

      return {
        departureFlights: formatItinerary(itineraries, 0),
        allItineraries: itineraries,
      };
    } catch (err) {
      setError((err as Error).message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchFlights,
    loading,
    error,
  };
};
