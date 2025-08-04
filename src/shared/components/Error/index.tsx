import { Box } from "@mui/material";

export const ErrorData = () => {
  return (
    <Box display="flex" alignItems="center" gap={4}>
      <Box display="flex" flexDirection="column" alignItems="start">
        <img
          src="https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_clr_74x24px.svg"
          alt="Logo de Google en color"
        />
        <p>
          <span style={{ fontWeight: 600 }}>404.</span> There's an error.
        </p>
        <p style={{ textAlign: "left" }}>
          No information available for this destination.
        </p>
      </Box>
      <img
        src="https://www.google.com/images/errors/robot.png"
        alt="Imagen de error"
      />
    </Box>
  );
};
