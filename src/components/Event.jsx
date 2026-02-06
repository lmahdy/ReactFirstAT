import React, { useState } from "react";
import { Card, Button, Alert } from "react-bootstrap";

const Event = (props) => {
  const [event, setEvent] = useState(props.event);

  const imagePath = `/images/${event.img}`;
  const placeholderPath = "/images/placeholder.jpg";

  const handleLike = () => {
    setEvent((prevEvent) => ({
      ...prevEvent,
      like: !prevEvent.like,
    }));
  };

  const handleBook = () => {
    if (event.nbTickets > 0) {
      setEvent((prevEvent) => ({
        ...prevEvent,
        nbTickets: prevEvent.nbTickets - 1,
        nbParticipants: prevEvent.nbParticipants + 1,
      }));
      window.alert("You have booked an event");
    }
  };

  return (
    <Card style={{ width: "18rem", margin: "10px" }}>
      <Card.Img
        variant="top"
        src={
          event.nbTickets === 0
            ? "/images/sold_out.png"
            : event.img
              ? imagePath
              : placeholderPath
        }
        alt={event.name}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = placeholderPath;
        }}
        style={{ height: "200px", objectFit: "cover" }}
      />
      <Card.Body>
        <Card.Title>{event.name}</Card.Title>
        <Card.Text>
          {event.description && event.description.substring(0, 100) + "..."}
        </Card.Text>
        <Card.Text>Price: {event.price} DT</Card.Text>
        <Card.Text>Number of tickets: {event.nbTickets}</Card.Text>
        <Card.Text>Number of participants: {event.nbParticipants}</Card.Text>

        <div className="d-flex justify-content-between align-items-center">
          <Button
            variant={event.like ? "danger" : "outline-primary"}
            onClick={handleLike}
          >
            {event.like ? "Dislike" : "Like"}
          </Button>
          <Button
            variant="primary"
            onClick={handleBook}
            disabled={event.nbTickets === 0}
          >
            {event.nbTickets === 0 ? "Sold Out" : "Book"}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default Event;
