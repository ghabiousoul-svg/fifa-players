import React from "react";
import Card from "react-bootstrap/Card";

const Player = ({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  image
}) => {
  return (
    <Card style={{ width: "18rem", margin: "10px", textAlign: "center" }}>
      <Card.Img variant="top" src={image} style={{ height: "250px", objectFit: "cover" }} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Équipe :</strong> {team} <br />
          <strong>Nationalité :</strong> {nationality} <br />
          <strong>Numéro :</strong> {jerseyNumber} <br />
          <strong>Âge :</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

/* Props par défaut */
Player.defaultProps = {
  name: "Inconnu",
  team: "Aucune équipe",
  nationality: "Inconnue",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/250"
};

export default Player;
