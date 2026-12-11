import { test, expect } from "vitest";
import { countRemaining } from "./todo.js";

test("counts only unfinished todos", () => {
    const todos = [
        { text: "Write Code", done: true },
        { text: "Write test", done: false },
        { text: "Open PR", done: false }
    ];
    expect(countRemaining(todos)).toBe(2);
});
