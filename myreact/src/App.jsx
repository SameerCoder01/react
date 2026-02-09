import React from "react";
import Header from "./components/Header";
import Wrapper from "./Wrapper";
import "./App.css";

function App() {
  const userss = [
    { name: "shakib", role: "Batsman", country: "India" },
    { name: "MS-DHONI", role: "WKT keeper", country: "INDIA" },
  ];

  return (
    <div className="app">
      <Header />

      <h2>Players List</h2>

      {userss.map((user, index) => (
        <div key={index} className="card">
          <h3>{user.name}</h3>
          <p>Role: {user.role}</p>
          <p>Country: {user.country}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
