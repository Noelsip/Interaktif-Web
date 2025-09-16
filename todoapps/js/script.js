// array untuk menyimpan todo
const todos = [];
const RENDER_EVENT = 'render-todo';

// membuat id secara unik
function generateId() {
    return +new Date();
}

// membuat object todo
function generateTodoObject(id, task, timestamp, isCompleted) {
    return {
        id,
        task,
        timestamp,
        isCompleted
    }
}

// Mencari todo berdasarkan id
function findTodo(todoId) {
    for (const todoItem of todos) {
        if (todoItem.id === todoId) {
            return todoItem;
        }
    }
    return null;
}

// Mencari index todo berdasarkan id
function findTodoIndex(todoId) {
    for (index in todos) {
        if (todos[index].id === todoId) {
            return index;
        }
    }
    return -1;
}

// untuk membuat elemen todo
function makeTodo(todoObject) {
    const textTitle = document.createElement('h2');
    textTitle.innerText = todoObject.task;

    const textTimestamp = document.createElement('p');
    textTimestamp.innerText = 'Dibuat pada: ' + todoObject.timestamp;

    const textContainer = document.createElement('div');
    textContainer.classList.add('inner');
    textContainer.append(textTitle, textTimestamp);

    const container = document.createElement('div');
    container.classList.add('item', 'shadow');
    container.append(textContainer);
    container.setAttribute('id', `todo-${todoObject.id}`);

    if (todoObject.isCompleted) {
        const undoButton = document.createElement('button');
        undoButton.classList.add('undo-button');

        undoButton.addEventListener('click', function() {
            undoTaskFromCompleted(todoObject.id);
        });

        const trashButton = document.createElement('button');
        trashButton.classList.add('trash-button');
        
        trashButton.addEventListener('click', function() {
            removeTaskFromCompleted(todoObject.id);
        });   

        container.append(undoButton, trashButton);
    } else{
        const checkButton = document.createElement('button');
        checkButton.classList.add('check-button');

        checkButton.addEventListener('click', function() {
            addTaskToCompleted(todoObject.id);
        });

        container.append(checkButton);
    }
    return container;
}

// menambah todo
function addTodo() {
    const textTodo = document.getElementById('title').value;
    const timestamp = document.getElementById('date').value;

    const generatedID = generateId();
    const todoObject = generateTodoObject(generatedID, textTodo, timestamp, false);
    todos.push(todoObject);
    console.log(todoObject);

    document.dispatchEvent(new Event(RENDER_EVENT));
}

// Menadai todo sebagai selesai(check active)
function addTaskToCompleted(todoId) {
    const todoTarget = findTodo(todoId);

    if (todoTarget == null) return;

    todoTarget.isCompleted = true;
    document.dispatchEvent(new Event(RENDER_EVENT));
}

// Menghapus todo
function removeTaskFromCompleted(todoId) {
    const todoTarget = findTodoIndex(todoId);

    if (todoTarget === -1) return;

    todos.splice(todoTarget, 1);
    document.dispatchEvent(new Event(RENDER_EVENT));
}

// Mengembalikan todo ke daftar uncompleted
function undoTaskFromCompleted(todoId) {
    const todoTarget = findTodo(todoId);

    if (todoTarget == null) return;

    todoTarget.isCompleted = false;
    document.dispatchEvent(new Event(RENDER_EVENT));
}


document.addEventListener('DOMContentLoaded', function() {
    const submitForm = document.getElementById('form');
    
    // event listener untuk submit form
    submitForm.addEventListener('submit', function(event) {
        event.preventDefault();
        addTodo();
        alert('Form telah disubmit!');
    });
});

// event listener untuk merender ulang todo
document.addEventListener(RENDER_EVENT, function() {
    // console.log(todos);

    const uncompletedTODOList = document.getElementById('todos');
    const complatedTODOList = document.getElementById('completed-todos');
    
    uncompletedTODOList.innerHTML = '';
    complatedTODOList.innerHTML = '';

    for (const todoItem of todos) {
        const todoElement = makeTodo(todoItem);

        if (!todoItem.isCompleted) {
            uncompletedTODOList.append(todoElement);
        } else{
            complatedTODOList.append(todoElement);
        }
    }
});