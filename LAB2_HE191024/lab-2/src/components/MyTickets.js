import React from 'react';
import { Container, Table } from 'react-bootstrap';
import { FaTicketAlt } from 'react-icons/fa';

function MyTickets({ tickets }) {
  return (
    <Container id="my-tickets" className="my-5">
      <h2 className="mb-4 fw-bold">
        <FaTicketAlt className="me-2" />
        My Tickets
      </h2>

      {tickets.length === 0 ? (
        <p className="text-muted">No tickets purchased yet.</p>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Movie Name</th>
              <th>Quantity</th>
              <th>Ticket Price</th>
              <th>Total Price</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>{ticket.name}</td>
                <td>{ticket.quantity}</td>
                <td>{ticket.price.toLocaleString('vi-VN')} VND</td>
                <td>{(ticket.quantity * ticket.price).toLocaleString('vi-VN')} VND</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}

export default MyTickets;
