import { useState } from "react";

export default function EventToDo({ title, buttonText, onButtonClick }) {
  const [task, setTask] = useState("");
  const [taks, setTaks] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const input = e.target.querySelector("input");
    const inputval = input.value.trim();

    if (inputval == "") {
      alert("this is empty box");
      return;
    }

    // state update (instead of only DOM manipulation)
    setTaks([...taks, inputval]);

    const li = document.createElement("li");
    li.innerHTML = `<span>${inputval}</span>
    <button class="deleteBtn">Delete</button>`;
    document.getElementById("tasklist").appendChild(li);

    input.value = "";
  };

  const handleclicklist = (e) => {
    if (e.target.className === "deleteBtn") {
      e.target.parentElement.remove();
    }
  };

  return (
    <div>
      <h1>{title}</h1>
      <button onClick={onButtonClick}>{buttonText}</button>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="End Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="submit">Add task</button>
      </form>

      <ul id="tasklist" onClick={handleclicklist}></ul>
    </div>
  );
}
