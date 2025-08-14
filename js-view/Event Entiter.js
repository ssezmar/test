/*
Необходимо реализовать класс EventEmitter, с возможностью подписки на разные события, отписки, и оповещения о событии для всех подписчиков.
Базовый пример для проверки:
class EventEmitter {
    // Реализуйте класс, чтобы заработал код ниже
}
 
const emitter = new EventEmitter()
 
const cb1 = () => console.log('cb1')
const cb2 = () => console.log('cb2')
 
emitter
    .on('event', cb1) // подписка коллбэка cb1 на событие 'event'
    .on('event', cb2)
    .emit('event') // срабатывание события 'event'
    // 'cb1'
    // 'cb2'
    .off('event', cb2) // отписка коллбэка cb2 от события 'event'
    .emit('event')
    // 'cb1'
Вопросы:
Какое должно быть поведение, если в коллбэке будет выброшено исключение?

Если в одном из коллбэков выбрасывается исключение, то обычно остальные подписчики всё равно должны выполниться
 — ошибку можно либо перехватить внутри emit (try/catch), либо позволить проброситься, но тогда выполнение следующих
обработчиков прервётся. На практике чаще используют перехват, чтобы одно падение не ломало все.

Как передавать данные при вызове события?

Данные передаются как аргументы при вызове emit, например:

emit(eventName, arg1, arg2, ...)
В обработчике эти аргументы принимаются как параметры коллбэка.

*/

// Answer
class EventEmitter {
    constructor() {
        this.events = new Map()
    }
 
    on(event, callback) {
        if (!this.events.has(event)) {
            this.events.set(event, new Set())
        }
        this.events.get(event).add(callback)
 
        return this
    }
 
    off(event, callback) {
        if (this.events.has(event)) {
            this.events.get(event).delete(callback)
        }
 
        return this
    }
 
    emit(event, payload) {
        if (this.events.has(event)) {
            this.events.get(event).forEach((callback) => {
                try {
                    callback(payload)
                } catch (e) {
                    console.error(e)
                }
            })
        }
 
        return this
    }
}