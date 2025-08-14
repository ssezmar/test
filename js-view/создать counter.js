/*
Можно предложить сначала рассказать все возможные способы решения которые знает кандидат, а потом выбрать для реализации наиболее интересный.

const counter = createCounter();
 
console.log(counter.count); // 0, далее должно быть инкрементировано
console.log(counter.count); // 1
console.log(counter.count); // 2
counter.count = 100; // Не должно быть изменено!
console.log(counter.count); // 3
 
// Реализовать createCounter
*/

function createCounter() {
  let count = 0;
 
  return {
    get count() {
      return count++;
    }
  };
}
