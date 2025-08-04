import { z } from "zod";
import dayjs, { Dayjs } from "dayjs";

export const formValuesSchema = z.object({
  flightType: z.enum(["round_trip", "one_way"]),
  cabinClass: z.enum(["economy", "premium_economy", "business", "first"]),
  adults: z.string().regex(/^\d+$/, "Should be a number").refine(val => parseInt(val) >= 1 && parseInt(val) <= 9, {
    message: "Should be between 1 and 99",
  }),
  originAirport: z.object({
    skyId: z.string(),
    entityId: z.string(),
    presentation: z.object({
      suggestionTitle: z.string(),
      subtitle: z.string()
    })
  },
  { error: "Origin airport is required" }
),
  destinationAirport: z.object({
    skyId: z.string(),
    entityId: z.string(),
    presentation: z.object({
      suggestionTitle: z.string(),
      subtitle: z.string()
    })
  },
  { error: "Destination airport is required" }
).optional(),
  date: z
  .custom<Dayjs>((val) => dayjs.isDayjs(val), 
  {
    message: "Invalid date",
  }).refine((val) => !!val, {
    message: "Required field",
  }
),
  returnDate: z
  .custom<Dayjs>((val) => dayjs.isDayjs(val), {
    message: "Invalid date",
  }).optional(),
});

export type FormValues = z.infer<typeof formValuesSchema>;

export const searchFlightsSchema = z.object({
  originSkyId: z.string().min(1),
  originEntityId: z.string().min(1),
  destinationSkyId: z.string().min(1),
  destinationEntityId: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), // YYYY-MM-DD
  returnDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(), // YYYY-MM-DD
  cabinClass: z.string().optional(),
  adults: z.string().optional(),
});

export type SearchFlightsParams = z.infer<typeof searchFlightsSchema>;