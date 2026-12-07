import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import MovieCard from './MovieCard';

function MovieList({ movies, onBuyTicket }) {
  return (
    <Container id="movies" className="my-5">
      <h2 className="mb-4 fw-bold">NOW SHOWING</h2>
      <Row className="g-4">
        {movies.map((movie) => (
          <Col key={movie.id} xs={12} sm={6} md={4}>
            <MovieCard movie={movie} onBuyTicket={onBuyTicket} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default MovieList;
