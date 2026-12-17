
import { describe, it, expect, vi } from "vitest";
import { Circle, Rectangle } from "../src/GameObjekts.ts";
describe("Rectangle Tests", () => {

    it("soll sich richtig bewegen", () => {

        const rectangle = new Rectangle(100, 100, "red");

        const ctx = {
            fillStyle: "",
            fillRect: vi.fn()
        } as unknown as CanvasRenderingContext2D;

        rectangle.update(0.1);
        rectangle.render(ctx);

        expect(ctx.fillRect).toHaveBeenCalledWith(
            110, 110, 50, 50
        );
    });

});


describe("Circle Tests", () => {

    it("soll sich richtig bewegen", () => {

        const circle = new Circle(100, 100, "blue");

        const ctx = {
            fillStyle: "",
            beginPath: vi.fn(),
            arc: vi.fn(),
            fill: vi.fn()
        } as unknown as CanvasRenderingContext2D;

        circle.update(0.1);
        circle.render(ctx);

        expect(ctx.arc).toHaveBeenCalledWith(
            110, 110, 25, 0, Math.PI * 2
        );
    });

});
