import ProjectCard from "./ProjectCard.jsx";

// Receives the (already filtered) projects and renders one card for each.
export default function ProjectList({ projects }) {
  if (projects.length === 0) {
    return <p className="empty">No projects match your search.</p>;
  }

  return (
    <ul className="list">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          title={project.title}
          description={project.description}
        />
      ))}
    </ul>
  );
}