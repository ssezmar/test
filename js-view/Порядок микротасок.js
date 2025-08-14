// В каком порядке выведутся сообщения?
// Почему?

Promise.resolve(1)
  .then(x => console.log(1))
  .catch(x => console.log(2))
  .then(x => console.log(3))
 
Promise.reject(2)
  .then(x => console.log(4))
  .then(x => console.log(5))
  .catch(x => console.log(6))
  .then(x => console.log(7))
 
// Запишите, в каком порядке значения выведутся в консоль:
//
//Далее убираем строчку с 5 и спрашиваем еще раз. Должно быть так:

Promise.resolve(1)
  .then(x => console.log(1))
  .catch(x => console.log(2))
  .then(x => console.log(3))
 
Promise.reject(2)
  .then(x => console.log(4))
  .catch(x => console.log(6))
  .then(x => console.log(7))
 
// Запишите, в каком порядке значения выведутся в консоль:
//

//Answer

// 1. 1.3,6,7
// 2. 1,6,3,7