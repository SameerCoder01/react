import React, { useState } from "react";

export default function Search() {
  const [search, setSearch] = useState("");

  const names = ["Shakib", "Megha", "Shubham","Megha PG"];

  const filteredStudents = names.filter((n) =>
    n.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Demo to show search</h2>

      <input
        type="text"
        placeholder="Enter key to search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredStudents.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
