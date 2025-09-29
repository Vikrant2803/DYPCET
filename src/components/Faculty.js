import React from 'react';
import { Container, Typography, Grid, Card, CardContent, Avatar } from '@mui/material';

function Faculty() {
  const faculty = [
    { name: 'Dr. John Doe', department: 'Computer Science', bio: 'Expert in AI and Machine Learning.' },
    { name: 'Prof. Jane Smith', department: 'Mathematics', bio: 'Specialist in Applied Mathematics.' },
    { name: 'Dr. Alice Johnson', department: 'Physics', bio: 'Researcher in Quantum Physics.' },
  ];

  return (
    <Container maxWidth="lg" style={{ marginTop: '20px' }}>
      <Typography variant="h4" gutterBottom>
        Faculty
      </Typography>
      <Grid container spacing={4}>
        {faculty.map((member, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card>
              <CardContent style={{ textAlign: 'center' }}>
                <Avatar style={{ width: 80, height: 80, margin: '0 auto 10px' }}>
                  {member.name.charAt(0)}
                </Avatar>
                <Typography variant="h6">{member.name}</Typography>
                <Typography variant="subtitle1" color="textSecondary">
                  {member.department}
                </Typography>
                <Typography variant="body2">{member.bio}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Faculty;
