import React from 'react';
import { Container, Typography, Grid, Card, CardMedia, CardContent } from '@mui/material';

function Gallery() {
  const images = [
    { src: '/college-image.jpg', title: 'Campus View' },
    { src: '/naaclogo.jpg', title: 'NAAC Logo' },
    { src: '/nbalogo.jpg', title: 'NBA Logo' },
    { src: '/UGClogo.png', title: 'UGC Logo' },
  ];

  return (
    <Container maxWidth="lg" style={{ marginTop: '20px' }}>
      <Typography variant="h4" gutterBottom>
        Gallery
      </Typography>
      <Grid container spacing={4}>
        {images.map((image, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card>
              <CardMedia
                component="img"
                height="200"
                image={image.src}
                alt={image.title}
              />
              <CardContent>
                <Typography variant="h6">{image.title}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Gallery;
