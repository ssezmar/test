/*
Вам предстоит реализовать простой drag & drop интерфейс с использованием чистого JavaScript (без фреймворков и библиотек). На странице должны быть два контейнера: один для элементов, которые можно перетаскивать (draggable items), и один для места, куда их можно поместить (drop zone). Пользователь должен иметь возможность захватить объект из первого контейнера и перенести его во второй.
Технические требования:
Можно использовать события mousedown, mousemove, и mouseup для обработки перетаскивания.
Можно использовать requestAnimationFrame для работы с анимацией
Можно использовать служебный класс _absolute для который добавляет postion: absoute и z-index для элемента
Можно реализовать с использование drag and drop API
Элемент при перетаскивании должен "прилипать" к курсору мыши и перемещаться вместе с ним.
После того как элемент отпущен внутри drop zone, он должен оставаться в этой зоне.
Если элемент отпущен вне drop zone, он возвращается в исходное местоположение.
https://interview.tinkoff.ru/admin/questions/57a175eb-f769-4c39-902a-0c96582dabb5
<script>
// Напиши код здесь
 
</script>
 
<div id="draggable-container">
<div class="draggable blue" draggable="true" id="draggable-1">Перетащи меня</div>
<div class="draggable olive-green" draggable="true" id="draggable-2">Перетащи меня</div>
<div class="draggable deep-pink" draggable="true" id="draggable-3">Перетащи меня</div>
</div>
 
<div id="drop-container"></div>
 
<style>
#draggable-container, #drop-container {
width: 300px;
height: 300px;
border: 1px solid #aaa;
position: relative;
box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
background-color: #f9f9f9;
border-radius: 4px;
}
 
.draggable {
width: 80%;
height: 50px;
margin: 10px auto;
color: white;
text-align: center;
line-height: 50px;
user-select: none;
border-radius: 5px;
box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
cursor: grab;
transition: transform 0.2s;
}
 
._absolute {
position: absolute;
z-index: 1;
}
 
.olive-green {
background-color: #808000;
}
 
.blue {
background-color: #007bff;
}
 
.deep-pink {
background-color: #FF1493;
}
 
.draggable:active {
cursor: grabbing;
transform: scale(1.05);
}
 
#drop-container {
margin-top: 20px;
display: flex;
flex-direction: column;
align-items: center;
justify-content: flex-start;
}
 
body {
font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
padding: 20px;
}
</style>
*/

// Answer

/*
Кандидат будет работать над реализацией функциональности drag & drop, используя чистый JavaScript. Имеется несколько ключевых моментов, на которые стоит обратить внимание в процессе выполнения задания. Проверьте следующие аспекты:
1. Использование Drag and Drop API: Оцените, знаком ли кандидат с HTML5 Drag and Drop API и способен ли он эффективно использовать его для создания интерактивного элемента перетаскивания.
2. Fallback на manual drag с использованием событий mouse: Если кандидат решит не использовать Drag and Drop API, обратите внимание на корректное использование событий mousedown, mousemove, и mouseup - это покажет их понимание низкоуровневых событий в браузере.
3. Использование requestAnimationFrame: Убедитесь, что кандидат знает о requestAnimationFrame для управления анимациями перетаскивания, что обеспечивает более плавную анимацию и более эффективное использование ресурсов браузера.
4. Обработка возврата в исходное местоположение: Проверьте, как кандидат обрабатывает случаи, когда элемент отпускается вне drop zone - элемент должен возвращаться обратно.
5. Классы и стили: Оцените, как кандидат использует предоставленные CSS стили и классы. Насколько хорошо он может интегрировать стилистику и функциональность.
6. Обработка ошибок: Заметьте, как кандидат обрабатывает потенциальные ошибки, например, если данные из dataTransfer не могут быть прочитаны.
Решение на EventListeners:
let selected = null;
    let origX = 0;
    let origY = 0;
    let mouseX = 0;
    let mouseY = 0;
 
    function dragInit(elem) {
        selected = elem;
        origX = elem.offsetLeft;
        origY = elem.offsetTop;
        elem.classList.add('_absolute');
        selected.style.cursor = 'grabbing';
    }
 
    function moveElem(e) {
        if (selected) {
            e.preventDefault();
            mouseX = e.clientX;
            mouseY = e.clientY;
            window.requestAnimationFrame(moveAt);
        }
    }
 
    function moveAt() {
        if (selected) {
            selected.style.left = `${mouseX - selected.offsetWidth / 2}px`;
            selected.style.top = `${mouseY - selected.offsetHeight / 2}px`;
        }
    }
     
    function destroy() {
        if (selected) {
            const dropContainer = document.getElementById('drop-container');
            const elemRect = selected.getBoundingClientRect();
            const dropRect = dropContainer.getBoundingClientRect();
 
            const isInDropZone = elemRect.left < dropRect.right &&
                elemRect.right > dropRect.left &&
                elemRect.top < dropRect.bottom &&
                elemRect.bottom > dropRect.top;
 
            if (isInDropZone) {
                selected.classList.remove('_absolute')
                dropContainer.appendChild(selected);
                selected.style.position = 'static';
            } else {
                selected.style.left = `${origX}px`;
                selected.style.top = `${origY}px`;
            }
 
            selected.style.cursor = 'grab';
            selected = null;
        }
 
        document.removeEventListener('mousemove', moveElem);
        document.removeEventListener('mouseup', destroy);
    }
 
    document.querySelectorAll('.draggable').forEach((elem) => {
        elem.addEventListener('mousedown', (e) => {
            dragInit(elem);
 
            document.addEventListener('mousemove', moveElem);
            document.addEventListener('mouseup', destroy);
        });
    });
Решение с D&D API
        const dropZone = document.getElementById('drop-container');
 
   document.querySelectorAll('.draggable').forEach(item => {
       item.addEventListener('dragstart', (e) => {
           const rect = item.getBoundingClientRect();
           const offsetX = e.clientX - rect.left;
           const offsetY = e.clientY - rect.top;
 
           e.dataTransfer.setData('text/plain', JSON.stringify({
               id: item.id,
               offsetX,
               offsetY
           }));
           e.dataTransfer.effectAllowed = 'move';
 
           item.style.opacity = '0.5';
       });
 
       item.addEventListener('dragend', (e) => {
           e.preventDefault();
           item.style.opacity = '1';
       });
   });
 
   dropZone.addEventListener('dragover', (e) => {
       e.preventDefault();
       e.dataTransfer.dropEffect = 'move';
   });
 
   dropZone.addEventListener('drop', (e) => {
       e.preventDefault();
       const data = e.dataTransfer.getData('text/plain');
       const {id} = JSON.parse(data);
       const draggedItem = document.getElementById(id);
 
       if (draggedItem) {
           dropZone.appendChild(draggedItem);
           draggedItem.style.position = 'static';
           draggedItem.style.opacity = '1';
       }
   });
Убедитесь, что кандидат понимает следующее:
1. Важность остановки распространения события и его значения по умолчанию в правильных местах. Это поможет избежать нежелательного поведения, особенно при работе с перетаскиваемыми элементами.
2. Как правильно рассчитать позицию элемента относительно курсора и контейнера, чтобы "прилипание" к курсору реализовывалось корректно.
3. Способы определения, находится ли перетаскиваемый элемент внутри drop zone при его отпускании.
5. Если кандидат выберет не использовать Drag and Drop API, нужно убедиться, что он понимает, как навесить события перетаскивания на элементы и управлять их состояниями.
Предоставьте эти подсказки, если видите, что кандидат столкнулся с вышеуказанными проблемами и не может самостоятельно их решить.
*/
