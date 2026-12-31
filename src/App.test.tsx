import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "../App";
describe("FocusRank", () => {
  it("renders the focus dashboard and timer", () => {
    render(<App />);
    expect(screen.getByText("Focus timer")).toBeTruthy();
    expect(screen.getByRole("button", { name: /start focusing/i })).toBeTruthy();
  });
});
