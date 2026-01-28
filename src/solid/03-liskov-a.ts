import {  Vehicle } from './03-liskov-b'


(() => {
    
    const printCarSeats = ( cars: Vehicle[] ) => {
        for (const car of cars) {
          console.log(car.getName() , car.getNumberOfSeats())
        }
    }

    const tesla = new Vehicle(4, "Tesla");
    const audi = new Vehicle(5, "Audi");
    const toyota = new Vehicle(5, "Toyota");
    const honda = new Vehicle(5, "Honda");
    const volvo = new Vehicle(5, "Volvo");

    const cars = [
        tesla,
        audi,
        toyota,
        honda,
        volvo
    ];


    printCarSeats( cars );
})();