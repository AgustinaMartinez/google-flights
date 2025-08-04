import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Navbar } from "./index";

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>(
    "react-router-dom"
  );

  return {
    ...actual,
    useNavigate: vi.fn(() => vi.fn()),
  };
});

describe("Navbar component", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("renders Google logo successfully", () => {
    render(
      <MemoryRouter initialEntries={["/travel"]}>
        <Navbar />
      </MemoryRouter>
    );

    const logo = screen.getByAltText("Google logo");
    expect(logo).toBeInTheDocument();
  });

  it("rendes all navbar items", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Navbar />
      </MemoryRouter>
    );

    const labels = [
      "Travel",
      "Explore",
      "Flights",
      "Hotels",
      "Vacation Rentals",
    ];

    labels.forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });

  it("shows avatar with the right image", () => {
    render(
      <MemoryRouter initialEntries={["/travel"]}>
        <Navbar />
      </MemoryRouter>
    );

    const avatar = screen.getByAltText("Avatar") as HTMLImageElement;
    expect(avatar.src).toContain(
      "https://avatars.githubusercontent.com/u/53585453"
    );
  });
});
