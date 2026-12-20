
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Tickets.css";

const Tickets = ({ env }) => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const apiUrl =
    env === "dev"
      ? "/api/dev/api/tickets"
      : "/api/prod/api/tickets";

  const fetchTickets = () => {
    axios
      .get(apiUrl)
      .then((response) => setTasks(response.data.tasks))
      .catch((error) => console.error("Error fetching tickets:", error));
  };

  useEffect(() => {
    fetchTickets();
  }, [env]);

  const addTicket = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please enter both title and description.");
      return;
    }

    try {
      await axios.post(apiUrl, {
        title,
        description
      });

      setTitle("");
      setDescription("");
      fetchTickets();
      alert("Ticket added successfully!");
    } catch (error) {
      console.error("Error adding ticket:", error);
      alert("Failed to add ticket.");
    }
  };

  return (
    <div className="tickets-container">
      <h1>{env.toUpperCase()} Tickets</h1>

      <form onSubmit={addTicket} className="ticket-form">
        <h2>Add New Ticket</h2>

        <input
          type="text"
          placeholder="Ticket title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Ticket description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button type="submit">Add Ticket</button>
      </form>

      <div className="task-container">
        <div className="column completed">
          <h2>Completed Tickets</h2>
          <ul>
            {tasks.filter(task => task.completed).map((task, index) => (
              <li key={task._id || index} className="task-item">
                {task.title} ({task.description})
                <br />
                <span className="created-at">
                  Created At: {task.created_at}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="column pending">
          <h2>Pending Tickets</h2>
          <ul>
            {tasks.filter(task => !task.completed).map((task, index) => (
              <li key={task._id || index} className="task-item">
                {task.title} ({task.description})
                <br />
                <span className="created-at">
                  Created At: {task.created_at}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Tickets;
