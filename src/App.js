import React from "react";
import { Card, Container } from "react-bootstrap";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

// Change this to your name or leave it empty
const firstName = "loujain"; // if empty => ""

function App() {
  return (
    <Container className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div>
        <Card style={{ width: "22rem", padding: "1rem", borderRadius: "15px" }}>
          <Image />
          <Card.Body className="text-center">
            <Name />
            <Price />
            <Description />
          </Card.Body>
        </Card>

        <div className="text-center mt-3 text-white">
          <h3>Hello, {firstName ? firstName : "there!"}</h3>

          {firstName && (
            <img
              src="https://m.media-amazon.com/images/I/610ub5kytVL.jpg"
              alt="profile"
              width="100"
              style={{ marginTop: "10px", borderRadius: "50%" }}
            />
          )}
        </div>
      </div>
    </Container>
  );
}

export default App;
