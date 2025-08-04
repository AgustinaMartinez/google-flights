import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ErrorData } from "./index";

describe("ErrorData component", () => {
  it("shows no information text", () => {
    render(<ErrorData />);
    expect(
      screen.getByText("No information available for this destination.")
    ).toBeInTheDocument();
  });

  it("renders robot error image", () => {
    render(<ErrorData />);
    const robotImage = screen.getByAltText("Imagen de error");
    expect(robotImage).toBeInTheDocument();
    expect(robotImage).toHaveAttribute(
      "src",
      "https://www.google.com/images/errors/robot.png"
    );
  });
});
