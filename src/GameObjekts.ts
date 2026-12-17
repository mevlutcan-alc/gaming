
export class Circle {

    private x: number;
    private y: number;
    private speedX: number = 100;
    private speedY: number = 100;
    private radius: number = 25;
    private color: string;

    constructor(x: number, y: number, color: string) {
        this.x = x;
        this.y = y;
        this.color = color;
    }

    public update(deltaTime: number): void {
        this.x += deltaTime * this.speedX;
        this.y += deltaTime * this.speedY;

        if (this.x - this.radius <= 0 ||
            this.x + this.radius >= 800) {
            this.speedX = -this.speedX;
        }

        if (this.y - this.radius <= 0 ||
            this.y + this.radius >= 600) {
            this.speedY = -this.speedY;
        }
    }

    public render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}


export class Rectangle {

    private x: number;
    private y: number;
    private speedX: number = 100;
    private speedY: number = 100;
    private width: number = 50;
    private height: number = 50;
    private color: string;

    constructor(x: number, y: number, color: string) {
        this.x = x;
        this.y = y;
        this.color = color;
    }

    public update(deltaTime: number): void {
        this.x += deltaTime * this.speedX;
        this.y += deltaTime * this.speedY;

        if (this.x <= 0 ||
            this.x + this.width >= 800) {
            this.speedX = -this.speedX;
        }

        if (this.y <= 0 ||
            this.y + this.height >= 600) {
            this.speedY = -this.speedY;
        }
    }

    public render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}
