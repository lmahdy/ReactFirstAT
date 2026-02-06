import React, { useEffect, useState } from "react";
import { Row, Col, Container, Alert } from "react-bootstrap";
import Event from "./Event";
import eventsData from "../data/events.json";

const Events = () => {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    console.log("Events Component Mounted");
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Container className="mt-5">
      {showWelcome && (
        <Alert variant="success">Hey welcome to Esprit Events</Alert>
      )}
      <h2 className="text-center mb-4">Events List</h2>
      <Row>
        {eventsData.map((event, index) => (
          <Col
            key={index}
            sm={12}
            md={6}
            lg={4}
            className="d-flex justify-content-center"
          >
            <Event event={event} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Events;
