import React, { useState, useEffect } from 'react';
import initialMovies from './data/movies';
import Header from './components/Header';
import Banner from './components/Banner';
import MovieList from './components/MovieList';
import MyTickets from './components/MyTickets';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [tickets, setTickets] = useState([]);

  const totalTickets = tickets.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    document.title = `CINEMA TICKET (${totalTickets})`;
  }, [totalTickets]);

  const handleBuyTicket = (movieId) => {
    const selectedMovie = movies.find((m) => m.id === movieId);
    if (!selectedMovie || selectedMovie.availableTickets === 0) return;

    setMovies(
      movies.map((movie) =>
        movie.id === movieId
          ? {
              ...movie,
              availableTickets: movie.availableTickets - 1,
              soldTickets: movie.soldTickets + 1,
            }
          : movie
      )
    );

    const existing = tickets.find((t) => t.id === movieId);
    if (existing) {
      setTickets(
        tickets.map((t) =>
          t.id === movieId ? { ...t, quantity: t.quantity + 1 } : t
        )
      );
    } else {
      setTickets([
        ...tickets,
        {
          id: selectedMovie.id,
          name: selectedMovie.name,
          price: selectedMovie.price,
          quantity: 1,
        },
      ]);
    }
  };

  return (
    <div>
      <Header totalTickets={totalTickets} />
      <Banner />
      <MovieList movies={movies} onBuyTicket={handleBuyTicket} />
      <MyTickets tickets={tickets} />
      <Footer />
    </div>
  );
}

export default App;
