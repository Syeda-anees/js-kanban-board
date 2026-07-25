const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskLists = document.querySelectorAll('.task-list');

// Load saved tasks on page startup
document.addEventListener('DOMContentLoaded', loadTasksFromLocalStorage);

// Add task event listener
addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text !== '') {
        createTaskCard(text, 'todo-list');
        taskInput.value = '';
        saveTasksToLocalStorage();
    }
});

function createTaskCard(text, columnId) {
    const card = document.createElement('div');
    card.classList.add('task-card');
    card.setAttribute('draggable', 'true');
    
    card.innerHTML = `
        <span>${text}</span>
        <button class="delete-btn">✕</button>
    `;

    // Drag event listeners
    card.addEventListener('dragstart', () => card.classList.add('dragging'));
    card.addEventListener('dragend', () => {
        card.classList.remove('dragging');
        saveTasksToLocalStorage();
    });

    // Delete task listener
    card.querySelector('.delete-btn').addEventListener('click', () => {
        card.remove();
        saveTasksToLocalStorage();
    });

    document.getElementById(columnId).appendChild(card);
}

// Drag & Drop logic for columns
taskLists.forEach(list => {
    list.addEventListener('dragover', (e) => {
        e.preventDefault();
        const draggingCard = document.querySelector('.dragging');
        if (draggingCard) {
            list.appendChild(draggingCard);
        }
    });
});

// Save tasks to LocalStorage
function saveTasksToLocalStorage() {
    const data = {};
    taskLists.forEach(list => {
        const tasks = [];
        list.querySelectorAll('.task-card span').forEach(span => {
            tasks.push(span.innerText);
        });
        data[list.id] = tasks;
    });
    localStorage.setItem('kanbanData', JSON.stringify(data));
}

// Restore tasks from LocalStorage
function loadTasksFromLocalStorage() {
    const data = JSON.parse(localStorage.getItem('kanbanData'));
    if (data) {
        Object.keys(data).forEach(listId => {
            data[listId].forEach(text => createTaskCard(text, listId));
        });
    }
}