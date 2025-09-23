import React from "react";
import { Container, Typography } from "@mui/material";

function About() {
  return (
    <Container sx={{ py: 5 }}>
      <Typography variant="h4" gutterBottom>
        About Us
      </Typography>
      <Typography>
        D.Y. Patil College is a leading institution offering quality education in
        engineering and technology. Our mission is to provide world-class
        learning opportunities and shape future leaders.
      </Typography>
    </Container>
  );
}

export default About;
