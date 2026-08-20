import { render, screen } from "@testing-library/react";
import App from "./App";
import "./testSetup";

test("shows the safe demo dashboard", () => {
  render(<App />);
  expect(screen.getByText(/simulation environment/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /connect demo device/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /emergency stop/i })).toBeInTheDocument();
});
