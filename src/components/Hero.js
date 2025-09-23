import React from "react";
import { Box, Typography, Button, Container } from "@mui/material";

function Hero() {
  return (
    <Box
      sx={{
        backgroundImage: "url('https://source.unsplash.com/1600x600/?college')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <Container>
        <Typography variant="h2" fontWeight="bold">
          Welcome to D.Y. Patil College
        </Typography>
        <Typography variant="h6" sx={{ mt: 2 }}>
          Your Future Starts Here
        </Typography>
        <Button variant="contained" color="secondary" sx={{ mt: 3 }}>
          Apply Now
        </Button>
      </Container>
    </Box>
  );
}

export default Hero;
