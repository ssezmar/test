/*
Напишите класс Person:
const person = new Person('Alex', 'Petrov');
person.fullName(); // 'Alex Petrov'
Унаследуйте от Person класс Employee:
const employee = new Employee('Alex', 'Petrov', 'developer');
employee.fullName(); // 'Alex Petrov (developer)'
Перепишите метод employee.fullName так, чтобы он работал через геттер без вызова.
employee.fullName; // 'Alex Petrov (developer)'
*/

// Решение

class Person {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
}

class Employee extends Person {
  constructor(firstName, lastName, position) {
    super(firstName, lastName);
    this.position = position;
  }

  // геттер вместо метода
  get fullName() {
    return `${super.fullName()} (${this.position})`;
  }
}

// Пример:
const person = new Person('Alex', 'Petrov');
console.log(person.fullName()); // 'Alex Petrov'

const employee = new Employee('Alex', 'Petrov', 'developer');
console.log(employee.fullName); // 'Alex Petrov (developer)'
