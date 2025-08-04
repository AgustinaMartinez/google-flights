import { Card, CardContent, Box, Typography, Divider } from "@mui/material";
import { FlightTakeoff, FlightLand } from "@mui/icons-material";
import type { FlightsData } from "@/modules/Flights/models/interfaces";

interface FlightCardProps {
  flight: FlightsData;
  selected?: boolean;
  onSelect?: () => void;
}

export const FlightCard = ({ flight, selected, onSelect }: FlightCardProps) => (
  <Card
    onClick={onSelect}
    variant="outlined"
    sx={{
      background: selected ? "#111112" : "transparent",
      borderRadius: 3,
      boxShadow: 3,
      p: 2,
      mb: 2,
      transition: "0.3s",
      "&:hover": {
        boxShadow: 6,
        cursor: "pointer",
        background: "#222326",
      },
    }}
  >
    <CardContent>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        mb={2}
      >
        <Box display="flex" alignItems="center" gap={2}>
          <img
            src={flight.carrier.logo}
            alt={flight.carrier.name}
            width={40}
            height={40}
            style={{ objectFit: "contain" }}
          />
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              {flight.carrier.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {flight.skyIds}
            </Typography>
          </Box>
        </Box>

        <Typography variant="h6" fontWeight="bold" color="primary">
          {flight.price}
        </Typography>
      </Box>

      <Divider sx={{ my: 1 }} />

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mt={2}
      >
        <Box textAlign="center">
          <FlightTakeoff sx={{ fontSize: 18, mb: 0.5 }} />
          <Typography variant="h6" fontWeight="bold">
            {flight.departureTime}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Departure
          </Typography>
        </Box>

        <Box textAlign="center">
          <Typography variant="body2" color="text.secondary">
            {flight.flightDuration}
          </Typography>
          <Typography variant="body2">
            {flight.stops === 0 ? "Direct" : `${flight.stops} stopover(s)`}
          </Typography>
        </Box>

        <Box textAlign="center">
          <FlightLand sx={{ fontSize: 18, mb: 0.5 }} />
          <Typography variant="h6" fontWeight="bold">
            {flight.arrivalTime}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Arrival
          </Typography>
        </Box>
      </Box>
    </CardContent>
  </Card>
);
