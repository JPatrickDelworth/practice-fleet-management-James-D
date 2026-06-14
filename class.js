/*
Instructions:
Scenario
    You’ve been hired to help a logistics company build a system to manage its fleet of
    vehicles. The system should be able to:
        1. Create individual vehicles with properties like type, make, model, year, and
           mileage.
        2. Add a method to update the mileage of a vehicle when it is used.
        3. Add a method to display the details of the vehicle in a user-friendly format.
        4. Instantiate multiple vehicles from the class and test your methods.

Tasks
    1. Define the Vehicle Class:
        ○ The constructor should include properties: type, make, model, year,
          and mileage.
        ○ Use default values for mileage (e.g., 0).
    2. Add Methods:
        ○ drive(distance): Increases the vehicle’s mileage by the given
          distance (in kilometers or miles).
        ○ getDetails(): Returns a formatted string describing the vehicle’s
          details.
    3. Create and Use Vehicle Objects:
        ○ Instantiate at least three vehicle objects with different properties (e.g.,
          a car, a truck, and a motorcycle).
        ○ Use the drive method to simulate trips and update mileage.
        ○ Use the getDetails method to print each vehicle’s updated
          information.
*/

class Vehicle { // Create Vehicle class
    constructor (type, make, model, year, mileage = 0) {
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
    }
    drive(distance) { // Adds distance input to vehicle mileage.
        console.log(`Adding mileage...`);
        return this.mileage += distance;
    }
    getDetails () { // Prints object info in an easy top read way.
        console.log(`This vehicle is a ${this.year} ${this.make} ${this.model} ${this.type}. It has ${this.mileage} miles.`);
    }
}

//Test 1:
let toyota = new Vehicle("sedan", "Toyota", "Corolla", 2023);
toyota.getDetails();
toyota.drive(1500);
toyota.getDetails();
toyota.drive(2400);
toyota.getDetails();
console.log("\n");

//Test 2:
let luxuryCar = new Vehicle("SUV", "BMW", "XM", 2026, 38562);
luxuryCar.getDetails();
luxuryCar.drive(142000);
luxuryCar.getDetails();
luxuryCar.drive(54);
luxuryCar.getDetails();
console.log("\n");

//Test 3:
let motorcycle = new Vehicle("motorcycle", "Harley-Davidson", "Street Glide Limited", 2027, 12);
motorcycle.getDetails();
motorcycle.drive(15);
motorcycle.getDetails();
motorcycle.drive(129);
motorcycle.getDetails();

