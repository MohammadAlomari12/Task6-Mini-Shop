import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { afterEach, test, expect, vi } from "vitest";
import Cart from "../src/component/Cart";

afterEach(cleanup);

test("renders the cart button", () => {
  render(<Cart count={0} onClick={() => {}} />);

  const button = screen.getByRole("button", { name: /cart/i });
  expect(button).toBeInTheDocument();
  expect(screen.getByText("0")).toBeInTheDocument();
});
test("call onClick exacylt one time when clicked",
  async ()=>{
    const handleClick=vi.fn();
    const user=userEvent.setup();
    render(<Cart count={5} onClick={handleClick}/>);
    const button=screen.getByRole("button",{name:/Cart/i});
    await user.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(screen.getByText("5")).toBeInTheDocument();
  }  
);
test("calls onClick twice when clicked twice",
  async ()=>{
    const handleClick=vi.fn();
    const user=userEvent.setup();
    render(<Cart count={10} onClick={handleClick}/>);
    const button=screen.getByRole("button",{name:/Cart/i});
    await user.click(button);
    await user.click(button);
    expect(handleClick).toHaveBeenCalledTimes(2);
    expect(screen.getByText("10")).toBeInTheDocument();
  }
);