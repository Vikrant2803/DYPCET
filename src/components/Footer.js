// src/components/Footer.js
import React from "react";
import { Box, Typography, Container } from "@mui/material";

export default function Footer() {
  return (
    <Box
      sx={{
        bgcolor: "primary.main",
        color: "white",
        py: 3,
        mt: 5,
        textAlign: "center",
      }}
    >
      <Container>
        <Typography variant="body1">
          © {new Date().getFullYear()} D.Y. Patil College of Engineering
        </Typography>
        <Typography variant="body2">
          Designed by Vikrant | Powered by React & Material UI
        </Typography>
      </Container>
    </Box>
  );
}
