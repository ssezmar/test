/*
Реализовать калькулятор на основе примера его использования.
Замечание 1: метод div должен выбрасывать ошибку "На ноль делить нельзя" при делении на ноль.
const calculator = createCalculator();
console.log(calculator.value); // 0
calculator.add(5);
console.log(calculator.value); // 5
calculator.add(7);
calculator.div(2);
console.log(calculator.value); // 6
*/

// Answer

/*
Допускается любое решение не содержащее багов, которое позволит выполнить поставленную задачу.
С помощью функции:
function createCalculator() {
    let innerValue = 0;
    return {
        get value() {
            return innerValue;
        },
        add: function (x) {
            innerValue += x;
        },
        div: function (x) {
            if (x === 0) {
                throw new Error('На ноль делить нельзя');
            }
 
            innerValue /= x;
        },
        magic: function (method) {
            return (x) => {
                try {
                    method.call(this, x);
                } finally {
                    return this.magic(method);
                }
            }
        }
    }
}
С помощью класса:
class Calculator {
    // да, мы в 2024, можно использовать #
    #innerValue = 0;
 
    get value() {
        return this.#innerValue;
    }
 
    add(x) {
        this.#innerValue += x;
    }
 
    div(x) {
        if (x === 0) {
            throw new Error('На ноль делить нельзя');
        }
        this.#innerValue /= x;
    }
 
    magic(method) {
        return (x) => {
            try {
                method.call(this, x);
            } finally {
                return this.magic(method);
            }
        }
    }
}
 
function createCalculator() {
    return new Calculator();
}
*/