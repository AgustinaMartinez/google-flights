import { formatMinutesToDuration } from "@/modules/Flights/helpers/datetime";
import type { FlightsData, Itinerary } from "@/modules/Flights/models/interfaces";
import dayjs from "dayjs";

export const formatItinerary = (
  itineraries: Itinerary[],
  legIndex: number,
  selectedLeg?: string
): FlightsData[] => {
  const mapItineraryToFlight = (itinerary: Itinerary): FlightsData => {
    const leg = itinerary.legs[legIndex];
    const carrier = leg.carriers.marketing[0];

    return {
      id: leg.id,
      carrier: {
        name: carrier.name,
        logo: carrier.logoUrl,
      },
      skyIds: `${leg.origin.displayCode} - ${leg.destination.displayCode}`,
      departureTime: dayjs(leg.departure).format("h:mm A"),
      arrivalTime: dayjs(leg.arrival).format("h:mm A"),
      flightDuration: formatMinutesToDuration(leg.durationInMinutes),
      stops: leg.stopCount,
      price: itinerary.price?.formatted ?? "N/A",
    };
  };

  if (selectedLeg) {
    const foundItinerary = itineraries.find((it) => it.legs[legIndex]?.id === selectedLeg);
    const mappedFlights = itineraries
      .filter((itinerary) => itinerary.id !== foundItinerary?.id)
      .map(mapItineraryToFlight);

    return foundItinerary
      ? [mapItineraryToFlight(foundItinerary), ...mappedFlights]
      : mappedFlights;
  }

  return itineraries.map(mapItineraryToFlight);
};



export const buildPagination = (departureFlights: FlightsData[] | undefined, currentPage: number): { totalPages: number; paginatedFlights: FlightsData[] } => {
  if (!departureFlights) return {} as { totalPages: number; paginatedFlights: FlightsData[] };
  const ITEMS_PER_PAGE = 5;

  const totalPages = Math.ceil(departureFlights.length / ITEMS_PER_PAGE);

  const paginatedFlights = departureFlights.length > 0
    ? departureFlights.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
      )
    : [];

  return { totalPages, paginatedFlights };
}