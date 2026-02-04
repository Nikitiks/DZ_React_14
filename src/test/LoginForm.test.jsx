import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi} from "vitest";
import LoginForm from "../components/LoginForm";
import userEvent from "@testing-library/user-event";

describe("LoginForm",()=>{
    it("значения в username обновляется",async ()=>{
        render(<LoginForm/>);
        const user = userEvent.setup();

        const nameInput = screen.getByLabelText(/Name/i);

        await user.type(nameInput, "Dima");

        expect(nameInput).toHaveValue("Dima");

    });
    it("форма отправляет значения", async()=>{
        render(<LoginForm/>);
        const user = userEvent.setup();

        const alertMock = vi.spyOn(window, "alert").mockImplementation(()=>{});

        const nameInput = screen.getByLabelText(/Name/i);
        const passwordInput = screen.getByLabelText(/Password/i);
        const button = screen.getByRole("button", {name: "Submit"});

        await user.type(nameInput,"Dima");
        await user.type(passwordInput,"1111");
        await user.click(button);

        expect(alertMock).toHaveBeenCalledWith("Submitted: Dima 1111");

        alertMock.mockRestore();
    });
})