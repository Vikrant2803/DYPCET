import React from "react";
import { Container, Typography, Grid, Card, CardContent } from "@mui/material";

function Courses() {
  const courses = ["Computer Science", "Mechanical", "Civil", "Electrical"];

  return (
    <Container sx={{ py: 5 }}>
      <Typography variant="h4" gutterBottom>
        Our Courses
      </Typography>
      <Grid container spacing={3}>
        {courses.map((course, index) => (
          <Grid item xs={12} md={3} key={index}>
            <Card>
              <CardContent>
                <Typography variant="h6">{course}</Typography>
                <Typography>4-year undergraduate program</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Courses;
