/* eslint-disable @typescript-eslint/no-unused-vars */
export const formatMinutesToDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours ? `${hours}h ${mins}m` : `${mins}m`;
};

export const buildQueryString = (params: Record<string, string | undefined>) => {
  return Object.entries(params)
    .filter(([_, value]) => value !== undefined)
    .map(
      ([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value!)}`
    )
    .join("&");
};