// src/components/Contact.js
import React from "react";
import { Container, Typography, TextField, Button, Grid, Paper } from "@mui/material";

export default function Contact() {
  return (
    <Container sx={{ py: 8 }}>
      <Typography variant="h4" gutterBottom textAlign="center" fontWeight="bold">
        Contact Us
      </Typography>
      <Grid container spacing={4}>
        {/* Contact Form */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Get in Touch
            </Typography>
            <form>
              <TextField fullWidth label="Name" margin="normal" required />
              <TextField fullWidth label="Email" type="email" margin="normal" required />
              <TextField
                fullWidth
                label="Message"
                multiline
                rows={4}
                margin="normal"
                required
              />
              <Button
                variant="contained"
                color="primary"
                sx={{ mt: 2 }}
                fullWidth
              >
                Submit
              </Button>
            </form>
          </Paper>
        </Grid>

        {/* College Info */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Our Address
            </Typography>
            <Typography>D.Y. Patil College of Engineering</Typography>
            <Typography>Kasaba Bawada, Kolhapur</Typography>
            <Typography>Phone: +91 98765 43210</Typography>
            <Typography>Email: info@dypatilcollege.com</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
