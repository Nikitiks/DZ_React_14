import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import LoginMessage from "../components/LoginMessage";

describe("LoginMessage", ()=>{
    it("при isLoggedIn=true отображается 'Welcome back!'",()=>{
        render(<LoginMessage isLoggedIn={true}/>);

        const message = screen.getByText("Welcome back!");

        expect(message).toBeInTheDocument();
    });
    it("при isLoggedIn=false отображается 'Please login.'",()=>{
        render(<LoginMessage isLoggedIn={false}/>);

        const message = screen.getByText("Please login.");

        expect(message).toBeInTheDocument();
    });
})