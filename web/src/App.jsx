import { useMemo, useState } from "react";

const initialProjects = [
  { id: 1, title: "Landing page", status: "todo", priority: "high", createdAt: "2026-02-01" },
  { id: 2, title: "API auth", status: "doing", priority: "med", createdAt: "2026-02-02" },
  { id: 3, title: "Dashboard UI", status: "done", priority: "low", createdAt: "2026-01-28" },
];

export default function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchQuery = p.title.toLowerCase().includes(query.toLowerCase());
      const matchStatus = status === "all" ? true : p.status === status;
      return matchQuery && matchStatus;
    });
  }, [projects, query, status]);

  const stats = useMemo(() => {
    const total = projects.length;
    const todo = projects.filter((p) => p.status === "todo").length;
    const done = projects.filter((p) => p.status === "done").length;
    return { total, todo, done };
  }, [projects]);

  function addProject() {
    const title = prompt("Nom du projet ?");
    if (!title) return;

    const newProject = {
      id: Date.now(),
      title,
      status: "todo",
      priority: "med",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setProjects([newProject, ...projects]);
  }

  function deleteProject(id) {
    if (!confirm("Supprimer ce projet ?")) return;
    setProjects(projects.filter((p) => p.id !== id));
  }

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", fontFamily: "system-ui" }}>
      <h1>📊 Project Tracker</h1>

      <div style={{ display: "flex", gap: 12, margin: "20px 0", flexWrap: "wrap" }}>
        <div style={boxStyle}>Total: <b>{stats.total}</b></div>
        <div style={boxStyle}>Todo: <b>{stats.todo}</b></div>
        <div style={boxStyle}>Done: <b>{stats.done}</b></div>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
        <input
          placeholder="Recherche…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={inputStyle}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)} style={inputStyle}>
          <option value="all">Tous</option>
          <option value="todo">Todo</option>
          <option value="doing">Doing</option>
          <option value="done">Done</option>
        </select>

        <button onClick={addProject} style={buttonStyle}>+ Ajouter</button>
      </div>

      <table width="100%" cellPadding="10" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #ddd", textAlign: "left" }}>
            <th>Titre</th>
            <th>Status</th>
            <th>Priorité</th>
            <th>Date</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {filteredProjects.map((p) => (
            <tr key={p.id} style={{ borderBottom: "1px solid #f0f0f0" }}>
              <td>{p.title}</td>
              <td>{p.status}</td>
              <td>{p.priority}</td>
              <td>{p.createdAt}</td>
              <td>
                <button onClick={() => deleteProject(p.id)}>🗑</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const boxStyle = {
  padding: 12,
  border: "1px solid #ddd",
  borderRadius: 8,
};

const inputStyle = {
  padding: 10,
  minWidth: 180,
};

const buttonStyle = {
  padding: "10px 14px",
  cursor: "pointer",
};
