import React from 'react';
import { Container, Typography, List, ListItem, ListItemText, Divider } from '@mui/material';

function Events() {
  const events = [
    { title: 'Annual Sports Day', date: '2023-12-15', description: 'A day filled with sports and activities.' },
    { title: 'Tech Fest', date: '2023-11-20', description: 'Showcase of technical projects and innovations.' },
    { title: 'Cultural Festival', date: '2023-10-30', description: 'Celebration of diverse cultures and traditions.' },
  ];

  return (
    <Container maxWidth="md" style={{ marginTop: '20px' }}>
      <Typography variant="h4" gutterBottom>
        Upcoming Events
      </Typography>
      <List>
        {events.map((event, index) => (
          <React.Fragment key={index}>
            <ListItem>
              <ListItemText
                primary={event.title}
                secondary={`${event.date}: ${event.description}`}
              />
            </ListItem>
            {index < events.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </List>
    </Container>
  );
}

export default Events;
