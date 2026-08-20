import { render, screen } from "@testing-library/react";
import App from "./App";
import "./testSetup";

test("shows the simulated wearable control system", () => {
  render(<App />);
  expect(screen.getByText(/simulation only/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /connect demo device/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /emergency stop/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /left arm/i })).toBeInTheDocument();
});
