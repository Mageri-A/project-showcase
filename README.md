m# Personal Project Showcase App

A single page React app where you can show your past projects, add new ones and search through them.

## Live Demo

https://project-showcase-kappa-one.vercel.app

## Features
- Landing page listing projects
- Form to add a new project (title and description, with validation)
- Live search that filters projects by title or description
- Responsive layout for phones, tablets and desktops

## Tech Used
- React 19 with Vite
- CSS (no UI library)
- Jest and React Testing Library

## Component Structure
- App (holds `projects` and `query` state)
  - Header
  - ProjectForm
  - SearchBar
  - ProjectList
    - ProjectCard

## Setup
1. Clone the repo: `git clone https://github.com/Mageri-A/project-showcase.git`
2. Go into the folder: `cd project-showcase`
3. Install packages: `npm install`
4. Start the app: `npm run dev`
5. Open the link shown in the terminal (usually http://localhost:5173)

## Usage
- Fill in the title and description, then press Add
- Type in the search box to filter the list

## Running Tests
- `npm test`

## Known Limitations
- Projects are stored in memory, so they reset when the page refreshes
- No edit or delete option yet
- Thumbnails show the first letter of the title instead of an image