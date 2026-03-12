import { render, screen } from "@testing-library/react";

import LoginPage from "@/app/(marketing)/login/page";
import SignupPage from "@/app/(marketing)/signup/page";

jest.mock("next-auth/react", () => ({
  signIn: jest.fn(),
}));

describe("Auth pages", () => {
  it("renders login page CTA", () => {
    render(<LoginPage />);
    expect(
      screen.getByText(/Welcome back to ExpenseDesk/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Continue with Google/i)).toBeInTheDocument();
  });

  it("renders signup page CTA", () => {
    render(<SignupPage />);
    expect(
      screen.getByText(/Create your ExpenseDesk workspace/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Sign up with Google/i)).toBeInTheDocument();
  });
});

