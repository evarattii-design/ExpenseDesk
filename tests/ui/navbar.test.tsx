import { render, screen } from "@testing-library/react";
import { Navbar } from "@/components/site/Navbar";

jest.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

jest.mock("next-auth/react", () => ({
  useSession: () => ({ data: null }),
  signIn: jest.fn(),
  signOut: jest.fn(),
}));

describe("Navbar", () => {
  it("renders logo and main links", () => {
    render(<Navbar />);
    expect(screen.getByText("ExpenseDesk")).toBeInTheDocument();
    expect(screen.getByText("Features")).toBeInTheDocument();
    expect(screen.getByText("Pricing")).toBeInTheDocument();
    expect(screen.getByText("About")).toBeInTheDocument();
  });
});

