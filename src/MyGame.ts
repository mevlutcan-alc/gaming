import { Game, GameFramework } from "./index.js";

// Klasse für ein einzelnes Rechteck
class Rectangle {

    private x: number;
    private y: number;

    private speedX: number = 100;
    private speedY: number = 100;

    private width: number = 50;
    private height: number = 50;

    private color: string;

    // Konstruktor: Startposition und Farbe festlegen
    constructor(x: number, y: number, color: string) {
        this.x = x;
        this.y = y;
        this.color = color;
    }

    // Position des Rechtecks aktualisieren
    public update(deltaTime: number): void {

        this.x += deltaTime * this.speedX;
        this.y += deltaTime * this.speedY;

        // Linker und rechter Rand
        if (this.x <= 0 || this.x + this.width >= 800) {
            this.speedX = -this.speedX;
        }

        // Oberer und unterer Rand
        if (this.y <= 0 || this.y + this.height >= 600) {
            this.speedY = -this.speedY;
        }
    }

    // Rechteck zeichnen
    public render(ctx: CanvasRenderingContext2D): void {

        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);

    }
}


// Hauptklasse des Spiels
class MyGame extends Game {

    // Liste mit allen Rechtecken
    private rectangles: Rectangle[] = [];

    // Rechtecke erstellen
    init(): void {

        this.rectangles.push(new Rectangle(0, 0, "red"));

        this.rectangles.push(new Rectangle(200, 200, "blue"));

        this.rectangles.push(new Rectangle(400, 100, "green"));

    }

    // Alle Rechtecke aktualisieren
    update(deltaTime: number): void {

        for (const rectangle of this.rectangles) {
            rectangle.update(deltaTime);
        }

    }

    // Alle Rechtecke zeichnen
    render(ctx: CanvasRenderingContext2D): void {

        ctx.clearRect(0, 0, 800, 600);

        for (const rectangle of this.rectangles) {
            rectangle.render(ctx);
        }

    }
}


// Spiel starten
const game = new MyGame();

const framework = new GameFramework(game, 800, 600, "canvas");

framework.start();
