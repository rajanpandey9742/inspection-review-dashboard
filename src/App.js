import React, { useEffect, useState } from "react";

function App() {
  const [defects, setDefects] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("defects.csv")
      .then((response) => {
        if (!response.ok) throw new Error("CSV not found in public folder");
        return response.text();
      })
      .then((data) => {
        const rows = data.split("\n").slice(1); // skip header
        const parsed = rows.map((row) => {
          const cols = row.split(",");
          return {
            id: cols[0] || "",
            type: cols[1] || "",
            description: cols[2] || "",
            latitude: cols[3] || "",
            longitude: cols[4] || "",
            voice: cols[5] || "",
          };
        });
        setDefects(parsed);
      })
      .catch((err) => {
        console.error("Error loading CSV:", err);
        setError(err.message);
      });
  }, []);

  if (error) {
    return (
      <div style={{ padding: "20px", fontFamily: "Arial", color: "red" }}>
        <h2>Error: {error}</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Inspection Review Dashboard</h1>
      <table
        border="1"
        cellPadding="8"
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Defect Type</th>
            <th>Description</th>
            <th>Latitude</th>
            <th>Longitude</th>
            <th>Voice Note</th>
          </tr>
        </thead>
        <tbody>
          {defects.map((d, idx) => (
            <tr key={idx}>
              <td>{d.id}</td>
              <td>{d.type}</td>
              <td>{d.description}</td>
              <td>{d.latitude}</td>
              <td>{d.longitude}</td>
              <td>{d.voice}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
