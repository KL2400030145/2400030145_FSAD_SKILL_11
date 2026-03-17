import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
function App() {
  const [data, setData] = useState([]);

  // Fetch API (runs on load)
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  // Axios API
  const fetchAxios = () => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => setData(res.data));
  };

  // Local JSON
  const loadLocal = () => {
    const localData = [
      { id: 1, name: "Lithishma" },
      { id: 2, name: "React User" }
    ];
    setData(localData);
  };

  return (
    <div className="container">
      <h2>React API Integration</h2>

      <button onClick={fetchAxios}>Load Axios Data</button>
      <button onClick={loadLocal}>Load Local JSON</button>

      <ul>
        {data.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;