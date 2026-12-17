
import { Game, GameFramework } from "./index.js";
import { Circle, Rectangle } from "./GameObjekts.js";


class MyGame extends Game {

    private rectangles: Rectangle[] = [];
    private circle!: Circle;

    init(): void {
        this.rectangles.push(new Rectangle(0, 0, "red"));
        this.rectangles.push(new Rectangle(200, 200, "blue"));
        this.rectangles.push(new Rectangle(400, 100, "green"));
        this.rectangles.push(new Rectangle(600, 300, "orange"));

        this.circle = new Circle(300, 300, "purple");
    }

    update(deltaTime: number): void {

        for (const rectangle of this.rectangles) {
            rectangle.update(deltaTime);
        }

        this.circle.update(deltaTime);
    }

    render(ctx: CanvasRenderingContext2D): void {

        ctx.clearRect(0, 0, 800, 600);

        for (const rectangle of this.rectangles) {
            rectangle.render(ctx);
        }

        this.circle.render(ctx);
    }
}


const game = new MyGame();

const framework = new GameFramework(
    game,
    800,
    600,
    "canvas"
);

framework.start();
