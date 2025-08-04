import { ErrorData } from "@/shared/components";
import { Box } from "@mui/material";

export default function Explore() {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="90vh"
      paddingX={2}
    >
      <ErrorData />
    </Box>
  );
}
