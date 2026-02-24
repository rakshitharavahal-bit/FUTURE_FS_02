import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");

  const loadLeads = async () => {
    const res = await fetch("http://localhost:5000/leads");
    const data = await res.json();
    setLeads(data);
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const addLead = async () => {
    if (!name || !email) return alert("Please fill all fields");

    await fetch("http://localhost:5000/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });

    setName("");
    setEmail("");
    loadLeads();
  };

  const updateStatus = async (id, status) => {
    await fetch(`http://localhost:5000/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    loadLeads();
  };

  const deleteLead = async (id) => {
    await fetch(`http://localhost:5000/delete/${id}`, {
      method: "DELETE",
    });
    loadLeads();
  };

  const filteredLeads = leads.filter((lead) =>
    lead.name.toLowerCase().includes(search.toLowerCase())
  );

  const countStatus = (status) =>
    leads.filter((l) => l.status === status).length;

  return (
    <div className="container">
      <h1>📊 Client Lead Management System</h1>
      <p className="subtitle">
        A simple CRM tool designed for small businesses to manage customer
        enquiries, track communication, and convert leads into clients.
      </p>

      {/* Dashboard Summary */}
      <div className="dashboard">
        <div className="card">New Leads: {countStatus("New")}</div>
        <div className="card">Contacted: {countStatus("Contacted")}</div>
        <div className="card">Converted: {countStatus("Converted")}</div>
      </div>

      {/* Add Lead */}
      <div className="form">
        <input
          placeholder="Client Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Client Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={addLead}>Add Lead</button>
      </div>

      {/* Search */}
      <input
        className="search"
        placeholder="🔍 Search Client..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Leads Table */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredLeads.map((lead) => (
            <tr key={lead._id}>
              <td>{lead.name}</td>
              <td>{lead.email}</td>
              <td>
                <select
                  value={lead.status}
                  className={`status ${lead.status}`}
                  onChange={(e) =>
                    updateStatus(lead._id, e.target.value)
                  }
                >
                  <option>New</option>
                  <option>Contacted</option>
                  <option>Converted</option>
                </select>
              </td>
              <td>{new Date(lead.createdAt).toLocaleDateString()}</td>
              <td>
                <button className="delete" onClick={() => deleteLead(lead._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;