import { describe, expect, it } from "vitest";
import { useToggle } from "../hooks/useToggle";
import { renderHook, act } from "@testing-library/react";

describe("useToggle", ()=>{
    it("начальное значение false", ()=>{
        const {result} = renderHook(useToggle);

        const [value] = result.current;

        expect(value).toBeFalsy();
    });
    it("значение меняется после вызова toggle", ()=>{
        const {result} = renderHook(useToggle);
        
        act(()=>{
            const [_, toggle] = result.current;
            toggle();
        });
        

        const [value] = result.current;

        expect(value).toBeTruthy();
    });
})