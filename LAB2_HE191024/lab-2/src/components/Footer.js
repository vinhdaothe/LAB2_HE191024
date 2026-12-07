import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container>
        <Row>
          <Col md={6} className="mb-3 mb-md-0">
            <h5>Student Information</h5>
            <p className="mb-1">Student Name: Dao The Vinh</p>
            <p className="mb-1">Student ID: HE191024</p>
            <p className="mb-0">Email: vinh@fpt.edu.vn</p>
          </Col>
          <Col md={6}>
            <h5>Vinh FILM TICKET</h5>
            <p className="mb-1">Contact: 0123 456 789 | FPT University, Hanoi</p>
            <p className="mb-0">&copy; 2026 CINEMA TICKET. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
