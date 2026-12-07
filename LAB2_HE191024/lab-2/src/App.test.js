import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders Cinema Ticket app with 6 movies and initial 0 tickets', () => {
  render(<App />);
  expect(screen.getByText(/My Tickets \(0\)/i)).toBeInTheDocument();
  expect(screen.getByText('Avengers: Endgame')).toBeInTheDocument();
  expect(screen.getByText('Inside Out 2')).toBeInTheDocument();
  expect(screen.getByText('Dune: Part Two')).toBeInTheDocument();
  expect(screen.getByText('Kung Fu Panda 4')).toBeInTheDocument();
  expect(screen.getByText('The Batman')).toBeInTheDocument();
  expect(screen.getByText('Spider-Man')).toBeInTheDocument();
});

test('buys a ticket, updates counts and calculates total price', () => {
  render(<App />);
  const buyButtons = screen.getAllByRole('button', { name: /Buy Ticket/i });
  expect(buyButtons.length).toBe(4);

  fireEvent.click(buyButtons[0]);
  fireEvent.click(buyButtons[0]);

  expect(screen.getByText(/My Tickets \(2\)/i)).toBeInTheDocument();
  expect(screen.getByText('68')).toBeInTheDocument();
  expect(screen.getByText(/180\.000 VND|180,000 VND/)).toBeInTheDocument();
});

test('disables buy button for out of stock movies', () => {
  render(<App />);
  const outOfStockButtons = screen.getAllByRole('button', { name: /OUT OF STOCK/i });
  expect(outOfStockButtons.length).toBe(2);
  outOfStockButtons.forEach((btn) => {
    expect(btn).toBeDisabled();
  });
});
