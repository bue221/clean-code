export class Vehicle {

    constructor(
        private numberOfSeats: number,
        private name: string
    ) {}

    getNumberOfSeats(): number {
        return this.numberOfSeats;
    }

    getName(): string {
        return this.name;
    }
}

// Uso:
// const tesla = new Vehicle(4, "Tesla");
// const audi = new Vehicle(5, "Audi");
// const toyota = new Vehicle(5, "Toyota");