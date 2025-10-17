import React from "react";

const UserCard = ({ name, age, bio }) => {
  const cardStyle = {
    border: "1px solid #ddd",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    padding: "20px",
    maxWidth: "300px",
    margin: "20px auto",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f9f9f9",
  };

  const nameStyle = {
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "#333",
  };

  const ageStyle = {
    color: "#666",
    margin: "8px 0",
  };

  const bioStyle = {
    fontStyle: "italic",
    color: "#555",
  };

  return (
    <div style={cardStyle}>
      <h2 style={nameStyle}>{name}</h2>
      <p style={ageStyle}>Age: {age}</p>
      <p style={bioStyle}>{bio}</p>
    </div>
  );
};

export default UserCard;
