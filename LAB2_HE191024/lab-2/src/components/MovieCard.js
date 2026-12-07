import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';

function MovieCard({ movie, onBuyTicket }) {
  const isOutOfStock = movie.availableTickets === 0;

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={movie.image}
        alt={movie.name}
        className="movie-img"
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{movie.name}</Card.Title>
        <Card.Text className="text-muted mb-1">Genre: {movie.genre}</Card.Text>
        <Card.Text className="mb-1">
          Price: <strong>{movie.price.toLocaleString('vi-VN')} VND</strong>
        </Card.Text>
        <Card.Text className="mb-1">
          Available Tickets: <strong>{movie.availableTickets}</strong>
        </Card.Text>
        <Card.Text className="mb-2">
          Sold Tickets: <strong>{movie.soldTickets}</strong>
        </Card.Text>

        <div className="mb-3">
          {isOutOfStock ? (
            <Badge bg="danger">OUT OF STOCK</Badge>
          ) : (
            <Badge bg="success">AVAILABLE</Badge>
          )}
        </div>

        <Button
          variant={isOutOfStock ? 'secondary' : 'primary'}
          className="mt-auto"
          disabled={isOutOfStock}
          onClick={() => onBuyTicket(movie.id)}
        >
          {isOutOfStock ? 'OUT OF STOCK' : 'Buy Ticket'}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
