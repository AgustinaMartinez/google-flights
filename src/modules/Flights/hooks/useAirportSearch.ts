import { fetchAirports } from '@/modules/Flights/services/flights.service';
import { useQuery } from '@tanstack/react-query';

export const useAirportSearch = (query: string) => {
  return useQuery({
    queryKey: ["airports", query],
    queryFn: () => fetchAirports(query),
    enabled: query.length > 2,
    staleTime: 1000 * 60 * 10, // 10 min
  });
};