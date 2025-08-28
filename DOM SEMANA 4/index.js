const app = document.getElementById("app-container"); // donde esta toda la monda
const boton = document.getElementById("add-task-btn"); // boton de agregar
const lista = document.getElementById("task-list");  // lista ul
const input = document.getElementById("task-input");   // donde escribo mis tareas
console.log(app, boton, lista);



function saveTasks() {
    const tareas = document.querySelectorAll('.task-item');
    const tareasArray = [];

    tareas.forEach(li => {
        const texto = li.firstChild.textContent; 
        tareasArray.push(texto);
    });

    localStorage.setItem('tasks', JSON.stringify(tareasArray));
}



function createTaskElement(tasktext) {
    const li = document.createElement('li');
    li.classList.add('task-item');

    const textoTarea = document.createTextNode(tasktext);
    li.appendChild(textoTarea);

    const eliminar = document.createElement('button');
    eliminar.classList.add('delete-btn');
    eliminar.textContent = 'X';

    eliminar.addEventListener('click', () => {
        li.remove();
        saveTasks();  
    });

    li.appendChild(eliminar);
    lista.appendChild(li);

    saveTasks(); 
}



const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');

addTaskBtn.addEventListener('click', () => {
  const texto = taskInput.value;  
  if (texto !== "") {
    createTaskElement(texto);  
    taskInput.value = "";     
  } else {
    alert("Por favor, ingresa una tarea válida.");
  }
});



function loadTasks() {
    const tareasGuardadas = localStorage.getItem('tasks'); 

    if (tareasGuardadas) {
        const tareasArray = JSON.parse(tareasGuardadas);
        tareasArray.forEach(tarea => {
            createTaskElement(tarea);
        });
    }
}

loadTasks();
