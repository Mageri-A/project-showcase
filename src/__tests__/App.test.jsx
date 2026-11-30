import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App.jsx";

test("renders the initial projects", () => {
  render(<App />);
  expect(screen.getByText("JavaScript Calculator")).toBeInTheDocument();
});

test("adds a new project from the form", async () => {
  render(<App />);
  await userEvent.type(screen.getByLabelText("Title"), "Weather App");
  await userEvent.type(screen.getByLabelText("Description"), "Shows a forecast.");
  await userEvent.click(screen.getByRole("button", { name: "Add" }));
  expect(screen.getByText("Weather App")).toBeInTheDocument();
});

test("shows an error when the form is empty", async () => {
  render(<App />);
  await userEvent.click(screen.getByRole("button", { name: "Add" }));
  expect(screen.getByRole("alert")).toBeInTheDocument();
});

test("filters projects with the search box", async () => {
  render(<App />);
  await userEvent.type(screen.getByLabelText("Search projects"), "bodmas");
  expect(screen.getByText("BODMAS Blocks")).toBeInTheDocument();
  expect(screen.queryByText("JavaScript Calculator")).not.toBeInTheDocument();
});

test("shows a message when no project matches", async () => {
  render(<App />);
  await userEvent.type(screen.getByLabelText("Search projects"), "zzz");
  expect(screen.getByText(/no projects match/i)).toBeInTheDocument();
});