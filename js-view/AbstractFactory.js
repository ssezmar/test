/*
Cоздать абстрактную фабрику, которая будет создавать объекты разных типов (например, автомобили).
Создайте абстрактную фабрику AbstractFactory, которая будет иметь методы createCar и createTruck.
Создайте классы Car и Truck, которые будут иметь общие свойства и методы.
Реализуйте методы createCar и createTruck в абстрактной фабрике, чтобы они возвращали объекты классов Car и Truck соответственно.
Создайте классы Sedan, Coupe, SUV и Pickup, которые будут наследовать от класса Car.
Реализуйте методы createCar и createTruck в классах Sedan, Coupe, SUV и Pickup, чтобы они возвращали объекты классов Car и Truck соответственно.
Создайте классы LightTruck и HeavyTruck, которые будут наследовать от класса Truck.
Реализуйте методы createCar и createTruck в классах LightTruck и HeavyTruck, чтобы они возвращали объекты классов Car и Truck соответственно.

 Описание задачи
class AbstractFactory {
  createCar() {
    throw new Error('You have to implement the method createCar');
  }
 
  createTruck() {
    throw new Error('You have to implement the method createTruck');
  }
}
 
const factory = new CarFactory();
const car = factory.createCar('Sedan');
const truck = factory.createTruck('Pickup');
 
console.log(car); // Car { type: 'Sedan' }
console.log(truck); // Truck { type: 'Pickup' }

Ожидаемый результат:
В консоли должны появиться объекты Car и Truck с соответствующими типами.
 */

// Answer

// Для запуска кода, вам нужно создать экземпляр класса CarFactory и вызвать методы createCar и createTruck.

class AbstractFactory {
  createCar() {
    throw new Error('You have to implement the method createCar');
  }
  createTruck() {
    throw new Error('You have to implement the method createTruck');
  }
}
class Car {
  constructor(type) {
    this.type = type;
  }
}
class Truck {
  constructor(type) {
    this.type = type;
  }
}
class Sedan extends Car {
  constructor() {
    super('Sedan');
  }
}
class Coupe extends Car {
  constructor() {
    super('Coupe');
  }
}
class SUV extends Car {
  constructor() {
    super('SUV');
  }
}
class Pickup extends Truck {
  constructor() {
    super('Pickup');
  }
}
class LightTruck extends Truck {
  constructor() {
    super('Light Truck');
  }
}
class HeavyTruck extends Truck {
  constructor() {
    super('Heavy Truck');
  }
}
class CarFactory extends AbstractFactory {
  createCar(type) {
    switch (type) {
      case 'Sedan':
        return new Sedan();
      case 'Coupe':
        return new Coupe();
      case 'SUV':
        return new SUV();
      default:
        throw new Error('Invalid car type');
    }
  }
  createTruck(type) {
    switch (type) {
      case 'Pickup':
        return new Pickup();
      case 'Light Truck':
        return new LightTruck();
      case 'Heavy Truck':
        return new HeavyTruck();
      default:
        throw new Error('Invalid truck type');
    }
  }
}