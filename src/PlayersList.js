import React from "react";
import Player from "./Player";
import players from "./players";
import Container from "react-bootstrap/Container";

const PlayersList = () => {
  return (
    <Container style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
      {players.map((player, index) => (
        <Player key={index} {...player} />
      ))}
    </Container>
  );
};

export default PlayersList;
