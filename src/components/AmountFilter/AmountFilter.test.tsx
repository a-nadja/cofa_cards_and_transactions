import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { AmountFilter } from "./AmountFilter";

const getAmountInput = () => screen.getByRole("spinbutton", { name: "Amount Filter" });
const renderControlledAmountFilter = (initialValue = "", onChange = vi.fn()) => {
  const ControlledFilter = () => {
    const [value, setValue] = useState(initialValue);
    const handleChange = (nextValue: string) => {
      setValue(nextValue);
      onChange(nextValue);
    };

    return <AmountFilter value={value} onChange={handleChange} />;
  };

  render(<ControlledFilter />);

  return { onChange };
};

test("should render amount filter label and numeric input", () => {
  render(<AmountFilter value="" onChange={vi.fn()} />);

  expect(screen.getByRole("region", { name: "Amount Filter" })).toBeInTheDocument();
  expect(getAmountInput()).toHaveAttribute("type", "number");
  expect(screen.getByPlaceholderText("Amount")).toBeInTheDocument();
});

test("should render provided value as controlled input state", () => {
  render(<AmountFilter value="250" onChange={vi.fn()} />);

  expect(getAmountInput()).toHaveValue(250);
});

test("should update controlled state when user types and clears input", async () => {
  const user = userEvent.setup();
  const { onChange } = renderControlledAmountFilter();

  await user.type(getAmountInput(), "123");

  expect(onChange).toHaveBeenCalled();
  expect(onChange).toHaveBeenLastCalledWith("123");
  expect(getAmountInput()).toHaveValue(123);

  await user.clear(getAmountInput());

  expect(onChange).toHaveBeenCalled();
  expect(onChange).toHaveBeenLastCalledWith("");
  expect(getAmountInput()).toHaveValue(null);
});
