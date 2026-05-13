const inputBox = document.getElementById("input-box");

const dateBox = document.getElementById("date-box");

const timeBox = document.getElementById("time-box");

const listContainer = document.getElementById("list-container");

const addBtn = document.getElementById("add-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let editIndex = null;

function addTask(){

    const taskName = inputBox.value.trim();

    const taskDate = dateBox.value;

    const taskTime = timeBox.value;

    if(taskName === ""){

        alert("Please enter task name");

        return;
    }

    const taskObject = {

        name: taskName,

        date: taskDate,

        time: taskTime
    };

    if(editIndex === null){

        tasks.push(taskObject);

    }

    else{

        tasks[editIndex] = taskObject;

        editIndex = null;

        addBtn.innerText = "Add";
    }

    saveTasks();

    clearInputs();

    displayTasks();
}

function displayTasks(){

    listContainer.innerHTML = "";

    tasks.forEach((task,index)=>{

        let li = document.createElement("li");

        li.innerHTML = `

            <div class="task-details">

                <h3>${task.name}</h3>

                <p>📅 Date : ${task.date || "No Date Selected"}</p>

                <p>⏰ Time : ${task.time || "No Time Selected"}</p>

            </div>

            <div class="task-buttons">

                <button class="edit-btn"
                        onclick="editTask(${index})">
                    Edit
                </button>

                <button class="delete-btn"
                        onclick="deleteTask(${index})">
                    Delete
                </button>

            </div>

        `;

        listContainer.appendChild(li);

    });

}

function editTask(index){

    inputBox.value = tasks[index].name;

    dateBox.value = tasks[index].date;

    timeBox.value = tasks[index].time;

    editIndex = index;

    addBtn.innerText = "Update";
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    displayTasks();
}1  

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function clearInputs(){

    inputBox.value = "";

    dateBox.value = "";

    timeBox.value = "";
}

displayTasks();