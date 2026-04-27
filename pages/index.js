import { useState, useEffect } from "react";
import ProjectCard from "../components/ProjectCard";
import Profile from "../components/Profile";

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [year, setYear] = useState("");

  // Load from localStorage
  useEffect(() => {
    const data = localStorage.getItem("projects");
    if (data) setProjects(JSON.parse(data));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const addProject = () => {
    if (!title) return;
    setProjects([...projects, { title, description, year }]);
    setTitle("");
    setDescription("");
    setYear("");
  };

  const clearAll = () => {
    setProjects([]);
    localStorage.removeItem("projects");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h1>My Portfolio</h1>

      <Profile />
      <hr />

      {/* FORM */}
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      /><br />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      /><br />

      <input
        placeholder="Year"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      /><br />

      <button onClick={addProject}>Add Project</button>
      <button onClick={clearAll}>Clear Portfolio</button>

      {/* CONDITIONAL RENDER */}
      {projects.length === 0 ? (
        <p>You haven't added any projects yet!</p>
      ) : (
        <div>
          {projects.map((p, i) => (
            <ProjectCard key={i} {...p} />
          ))}
        </div>
      )}
    </div>
  );
}