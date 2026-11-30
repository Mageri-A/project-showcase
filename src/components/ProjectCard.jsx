// Shows one project: a thumbnail on the left, title and description on the right.
export default function ProjectCard({ title, description }) {
  return (
    <li className="card">
      <div className="thumb" aria-hidden="true">
        {title.charAt(0).toUpperCase()}
      </div>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </li>
  );
}