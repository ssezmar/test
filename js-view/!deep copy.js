/*
Реализуйте функцию "deep copy" (глубокое копирование) для объекта в JavaScript. Глубокое копирование означает, что все значения объекта копируются и любое изменение данных исходного объекта не влияет на копию, и наоборот.

Кандидат можем вспомнить про способе копирования с помощью JSON.parse(JSON.stringify()) / structuredClone(). Спрашиваем про нюансы рботы с этими способами. Спрашиваем про нюансы работы с функциями, что хотим услышать:

JSON.parse(JSON.stringify()):
Если объект содержит функции, undefined, символы (Symbol) или циклические ссылки, они будут потеряны в процессе копирования
Объекты Date будут преобразованы в строки, а регулярные выражения потеряны.
Объекты Map, Set, WeakMap, WeakSet и ArrayBuffer не могут быть скопированы с использованием

structuredClone():
Выбросит ошибку "could not be cloned" если в объекте копирования будет присутсвовать функция

После этого просим реализовать свою функцию.

В ходе решения можно обсудить с кандидатом следующие вопросы (не обязательно все):
Как проверить, что в переменной лежит объект?
Как проверить, что в переменной лежит массив?
Что возвращает typeof?
Как проверить, что объект X является наследником Y?
*/

/*
function deepCopy(obj) { 
 // Напиши тут код
  return {}
}
Проверочный код :
const nullProto = Object.create(null);
const copyNullProto = deepCopy();
console.assert(copyNullProto !== nullProto, 'Копия объекта не должна быть той же самой ссылкой');
 
 
const obj = { a: 1, b: { c: 2, d: [3, 4] } };
const copyObj = deepCopy(obj);
console.assert(copyObj !== obj, 'Копия объекта не должна быть той же самой ссылкой');
console.assert(copyObj.b !== obj.b, 'Вложенный объект должен быть глубоко скопирован');
console.assert(copyObj.b.d !== obj.b.d, 'Вложенный массив должен быть глубоко скопирован');
console.assert(JSON.stringify(copyObj) === JSON.stringify(obj), 'Копия объекта должна быть равна оригиналу');
 
// Тестирование копирования массива
const arr = [{ a: 1, b: 2 }, [3, 4]];
const copyArr = deepCopy(arr);
console.assert(copyArr !== arr, 'Копия массива не должна быть той же самой ссылкой');
console.assert(copyArr[0] !== arr[0], 'Объекты в массиве должны быть глубоко скопированы');
console.assert(copyArr[1] !== arr[1], 'Вложенные массивы должны быть глубоко скопированы');
console.assert(JSON.stringify(copyArr) === JSON.stringify(arr), 'Копия массива должна быть равна оригиналу');
 
console.log('Проверка закончена. Проверьте консоль на наличие ошибок.');
*/

// Эталонное решение:
function deepCopy(obj) {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }
 
    let copy;
 
    if (Array.isArray(obj)) {
        copy = [];
        obj.forEach((elem, index) => {
            copy[index] = deepCopy(elem);
        });
        return copy;
    }
 
    copy = Object.getPrototypeOf(obj) === null ?    Object.create(null) : {};
    for (const key in obj) {
        if (Object.hasOwn(obj, key)) {
            copy[key] = deepCopy(obj[key]);
        }
    }
    return copy;
}