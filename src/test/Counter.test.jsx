import { describe, expect, it } from "vitest";
import Counter from "../components/Counter";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

describe("Counter", ()=>{
    it("начальное значение счетчика 0", ()=>{
        render(<Counter/>);

        const span = screen.getByTestId("count");
        expect(span).toHaveTextContent("0");
    });
    it("счетчик меняется",async()=>{
        render(<Counter/>);

        const user = userEvent.setup();

        const button = screen.getByRole("button", { name: "Increment" });
        const span = screen.getByTestId("count");

        await user.click(button);

        expect(span).toHaveTextContent("1");
    });
    it("нажатие на кнопку", async()=>{
        render(<Counter/>);

        const user = userEvent.setup();
        const button = screen.getByRole("button", { name: "Increment" });

        expect(button).toBeInTheDocument();

        await user.click(button);
    })
});