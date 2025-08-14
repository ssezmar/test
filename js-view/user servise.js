/*
Что выведет код? Что ожидалось? Как исправить? Предложите несколько вариантов.

Исправить программу так, чтобы она падала при выполнении данного кода.
*/
const userService = {
    currentFilter: 'active',
    users: [
        {name: 'Alex', status: 'active'},
        {name: 'Nick', status: 'deleted'},
    ],
    getFilteredUsers: function() {
        return this.users.filter(function (user) {
            return user.status === this.currentFilter;
        });
    }
};
 
console.log(userService.getFilteredUsers());

/*
1. Выведет пустой массив, хотелось бы { name: 'Alex' } . Проблема в том, что функция в фильтре имеет
глобальный контекст или undefined  при наличии  use strict 
Исправить проще всего в порядке простоты:
анонимной функцией внутри filter 
const self = this 
bind/call/apply 
передать this  вторым аргументом в filter  (мало кто знает)
2. Добавить вверху файла use strict .
*/