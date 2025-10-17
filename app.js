import React from "react";
import UserCard from "./usercard";

function App() {
  return (
    <div>
      <UserCard 
        name="Charan asish"
        age={18}
        bio="A pasionate developer who loves creating web apps using React."
      />
    </div>
  );
}

export default App;
