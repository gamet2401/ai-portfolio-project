export default function ProjectCard({ title, description, year }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "10px",
      margin: "10px",
      borderRadius: "8px"
    }}>
      <h3>{title}</h3>
      <p>{description}</p>
      <small>{year}</small>
    </div>
  );
}