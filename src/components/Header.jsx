// Page title bar. The text comes in as a prop so the component stays reusable.
export default function Header({ title }) {
  return (
    <header className="header">
      <h1>{title}</h1>
    </header>
  );
}