/** 
 * These interfaces are used in Airport service
*/

export interface SkyScrapperAirportResponse {
  status: boolean;
  data: SkyScrapperAirport[];
}

export interface SkyScrapperAirport {
  skyId: string;
  entityId: string;
  presentation: Presentation;
  navigation: Navigation;
}

export interface Presentation {
  title: string;
  suggestionTitle: string;
  subtitle: string;
}

export interface Navigation {
  entityId: string;
  entityType: string;
  localizedName: string;
  relevantFlightParams: RelevantFlightParams;
  relevantHotelParams: RelevantHotelParams;
}

export interface RelevantFlightParams {
  skyId: string;
  entityId: string;
  flightPlaceType: string;
  localizedName: string;
}

export interface RelevantHotelParams {
  entityId: string;
  entityType: string;
  localizedName: string;
}

export interface FlightLegData {
  carrier: {
    name: string;
    logo: string;
  }
  skyIds: string;
  departureTime: string;
  arrivalTime: string;
  flightDuration: string;
  stops: number;
}

export interface FlightsData extends FlightLegData {
  id: string;
  price: string;
  returnLegs?: Leg[];
}

export interface FlightsDataResponse {
  departureFlights: FlightsData[];
  allItineraries: Itinerary[];
}

/** 
 * These interfaces are used in Search Flights response
*/

export interface SearchFlightsResponse {
  status: boolean;
  timestamp: number;
  data: SearchFlightsData;
}

export interface SearchFlightsData {
  context: SearchContext;
  messages: unknown[];
  filterStats: FilterStats;
  flightsSessionId: string;
  destinationImageUrl: string;
  itineraries: Itinerary[];
}

export interface SearchContext {
  status: "incomplete" | "complete";
  sessionId: string;
  totalResults: number;
}

export interface FilterStats {
  duration: DurationStats;
  total: number;
  hasCityOpenJaw: boolean;
  multipleCarriers: MultipleCarriers;
  airports: AirportList[];
  carriers: Carrier[];
  stopPrices: StopPrices;
  alliances: Alliance[];
}

export interface DurationStats {
  min: number;
  max: number;
  multiCityMin: number;
  multiCityMax: number;
}

export interface MultipleCarriers {
  minPrice: string;
  rawMinPrice: number | null;
}

export interface StopPrices {
  direct: StopAvailability;
  one: StopAvailability;
  twoOrMore: StopAvailability;
}

export interface StopAvailability {
  isPresent: boolean;
  formattedPrice: string;
  rawPrice: number;
}

/** 
 * These interfaces are used in Search Incomplete response
*/

export interface SearchIncompleteResponse {
  status: boolean;
  timestamp: number;
  data: SearchFlightsData;
}

export interface Itinerary {
  id: string;
  price: Price;
  legs: Leg[];
  isSelfTransfer: boolean;
  isProtectedSelfTransfer: boolean;
  farePolicy: {
    isChangeAllowed: boolean;
    isPartiallyChangeable: boolean;
    isCancellationAllowed: boolean;
    isPartiallyRefundable: boolean;
  }
  eco: {
    ecoContenderDelta: number;
  }
  isMashUp: boolean;
  hasFlexibleOptions: boolean;
  score: number;
}

export interface Price {
  raw: number;
  formatted: string;
  pricingOptionId: string;
}

export interface Leg {
  id: string;
  origin: Place;
  destination: Place;
  durationInMinutes: number;
  stopCount: number;
  isSmallestStops: boolean;
  departure: string;
  arrival: string;
  timeDeltaInDays: number;
  carriers: Carrier;
  segments: Segment[];
}

export interface Place {
  id: string;
  entityId: string;
  name: string;
  displayCode: string;
  city: string;
  country: string;
  isHighlighted: boolean;
}

export interface Carrier {
  marketing: Marketing[];
  operationType: string;
}

export interface Marketing {
  id: number;
  alternateId: string;
  logoUrl: string;
  name: string;
}

export interface CarrierData {
  id: number;
  name: string;
  alternateId: string;
  allianceId: number;
  displayCode: string;
}

export interface Segment {
  id: string;
  origin: SegmentPlace;
  destination: SegmentPlace;
  departure: string;
  arrival: string;
  durationInMinutes: number;
  flightNumber: string;
  marketingCarrier: CarrierData;
  operatingCarrier: CarrierData;
  transportMode: string;
}

export interface SegmentPlace {
  flightPlaceId: string;
  displayCode: string;
  parent: {
    flightPlaceId: string;
    displayCode: string;
    name: string;
    type: string;
  },
  name: string;
  type: string;
  country: string;
}

export interface AirportList {
  city: string;
  airports: Airport[]
}

export interface Airport {
  id: string;
  entityId: string;
  name: string;
}

export interface Alliance {
  id: number;
  name: string;
}