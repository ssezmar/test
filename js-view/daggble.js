/*
Условие задачи
Реализуйте возможность перетаскивания (dragging) элемента на странице, используя чистый JavaScript (без сторонних библиотек или фреймворков). Для упрощения задачи вы можете использовать простой HTML и CSS. Ваше решение должно корректно обрабатывать начало и завершение перетаскивания, а также перемещение элемента по странице.
Требования:
Создайте элемент, который можно перетаскивать.
Пользователь должен иметь возможность начать перетаскивание, нажав на элемент и удерживая кнопку мыши.
Элемент должен следовать за движением мыши, пока кнопка мыши удерживается.
Перетаскивание должно завершиться, когда пользователь отпустит кнопку мыши.
Элемент должен оставаться на новом месте после завершения перетаскивания.
Элемент должен анимироваться (уменьшиться в размерах, изменить цвет и превращаться в круг при нажатии и обратно в квадрат при отпускании), сами анимации должны быть плавными
Ожидаемый результат:
Пользователь должен иметь возможность начать перетаскивание элемента, нажимая и удерживая кнопку мыши, перемещать элемент по странице и останавливать перетаскивание, отпуская кнопку мыши. Элемент должен плавно перемещаться за курсором мыши и оставаться в новом положении после отпускания кнопки мыши.
Запрещено использовать любые библиотеки или фреймворки для обработки событий или манипуляции DOM.

https://interview.tinkoff.ru/admin/questions/718d67f6-89c5-46f6-9d99-cffe4cb56715
*/

/*
const draggable = document.querySelector('.draggable');
 
    const makeDraggable = (element) => {
        const onMouseDown = (event) => {
            const startX = event.clientX;
            const startY = event.clientY;
            const initialX = element.offsetLeft;
            const initialY = element.offsetTop;
 
            element.classList.add('drag');
 
            const onMouseMove = (e) => {
                const newX = initialX + (e.clientX - startX);
                const newY = initialY + (e.clientY - startY);
 
                const boundedX = Math.max(0, Math.min(newX, window.innerWidth - element.offsetWidth));
                const boundedY = Math.max(0, Math.min(newY, window.innerHeight - element.offsetHeight));
 
                 
                element.style.left = `${boundedX}px`;
                element.style.top = `${boundedY}px`;
 
                e.preventDefault();
            };
 
            const onMouseUp = () => {
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
                element.classList.remove('drag');
            };
 
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
 
            event.preventDefault();
        };
 
        element.addEventListener('mousedown', onMouseDown);
    };
 
    makeDraggable(draggable);
.draggable {
position: absolute;
width: 100px;
height: 100px;
background-color: lightblue;
cursor: grab;
transition: background-color .2s ease, transform .2s ease, border-radius .2s ease;
}
 
.drag {
background-color: red;
border-radius: 50px;
cursor: grabbing;
transform: scale(.7);
}
*/