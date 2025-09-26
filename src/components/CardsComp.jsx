import React from "react";
import { Card, Col } from "react-bootstrap";

function CardsComp({ title, text, image }) {
  return (
    <Col md={4}>
      <Card className="shadow-sm h-100">
        <Card.Img variant="top" src={image} className="p-3" />
        <Card.Body>
          <Card.Title>{title}</Card.Title>
          <Card.Text>{text}</Card.Text>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default CardsComp;