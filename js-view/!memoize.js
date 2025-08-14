/*
Необходимо реализовать memoize, которая принимает на вход функцию и возвращает её замемоизированную версию, которая запоминает результаты её работы. При последующих вызовах с теми же аргументами, функция должна будет взять результат из кэша, вместо повторного вызова.
В качестве входного параметра для мемоизированной функции ограничимся одним аргументом любого примитивного типа.
У мемоизированной функции должен быть метод для очистки её кэша memoizedFn.clearCache() 
const memoize = (fn) => {
    // TODO
};
*/

// Answer

/* БРАТИ ВНИМАНИЕ
undefined - это валидный результат компутации, поэтому необходимо убедиться, что кандидат использует map.has() / 'key' in obj / obj.hasOwnProperty() и т.д.
если напрямую присвоить memoizedFn.clearCache = map.clear, будут траблы с контекстом */
const memoize = (fn) => {
    const cache = new Map()
   
    const memoizedFn = (arg) => {
        if (cache.has(arg)) return cache.get(arg);
 
        const result = fn(arg);
        cache.set(arg, result);
        return result;
    };
    memoizedFn.clearCache = () => cache.clear();
   
    return memoizedFn;
};