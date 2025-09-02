class Vehicle {
  constructor(make, model, year, type, mileage = 0) {
    this.make = make;
    this.model = model;
    this.year = year;
    this.type = type;
    this.mileage = mileage;
  }
  drive(distance) {
    this.mileage += distance;
      }
  getDetails() {
    return `${this.year} ${this.make} ${this.model} (${this.type}) - ${this.mileage} miles`;
  }
}

let car = new Vehicle("Toyota", "Camry", 2020, "Sedan", 5000);
let truck = new Vehicle("Ford", "F-150", 2018, "Truck", 15000);
let bike = new Vehicle("Harley-Davidson", "Street 750", 2021, "Motorcycle", 2000);

car.drive(100);
truck.drive(200);
bike.drive(150);

console.log(car.getDetails());
console.log(truck.getDetails());
console.log(bike.getDetails());