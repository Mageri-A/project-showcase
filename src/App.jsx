import { useState } from "react";
import Header from "./components/Header.jsx";
import ProjectForm from "./components/ProjectForm.jsx";
import SearchBar from "./components/SearchBar.jsx";
import ProjectList from "./components/ProjectList.jsx";
import "./App.css";

const INITIAL_PROJECTS = [
  { id: 1, title: "JavaScript Calculator", description: "A calculator built with HTML, CSS and JavaScript." },
  { id: 2, title: "SDF PT06 Landing Page", description: "A responsive landing page for a class project." },
  { id: 3, title: "BODMAS Blocks", description: "A maths game that teaches order of operations." },
];

// App owns the shared state: the project list and the search text.
export default function App() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [query, setQuery] = useState("");

  // Passed to ProjectForm. Adds the new project to the top of the list.
  function addProject({ title, description }) {
    setProjects((prev) => [{ id: Date.now(), title, description }, ...prev]);
  }

  // Derived data: the filtered list is calculated, so it needs no extra state.
  const q = query.trim().toLowerCase();
  const visibleProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );

  return (
    <div className="app">
      <Header title="Personal Project Showcase App" />
      <main className="container">
        <ProjectForm onAddProject={addProject} />
        <section className="panel" aria-label="Projects">
          <SearchBar query={query} onQueryChange={setQuery} />
          <ProjectList projects={visibleProjects} />
        </section>
      </main>
    </div>
  );
}