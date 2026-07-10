import Task from "./classes/Task.js";

import TaskManager from "./classes/TaskManager.js";

import {UI} from "./ui.js";

import {
    saveTasks,
    loadTasks
} from "./modules/storage.js";

import {
    validateTask
} from "./modules/validator.js";

import {
    log
} from "./logger.js";



const manager = new TaskManager();

const ui = new UI();



manager.tasks = loadTasks();



ui.render(
    manager.getTasks()
);





const addBtn =
document.getElementById("addBtn");


const taskInput =
document.getElementById("taskInput");


const dueDate =
document.getElementById("dueDate");


const priority =
document.getElementById("priority");





addBtn.addEventListener(
"click",
()=>{


    const title =
    taskInput.value.trim();



    if(!validateTask(title)){

        alert(
        "Enter valid task"
        );

        return;

    }




    const task =
    new Task(

        Date.now(),

        title,

        dueDate.value,

        priority.value

    );



    manager.addTask(task);



    saveTasks(
        manager.getTasks()
    );



    ui.render(
        manager.getTasks()
    );



    taskInput.value="";

    log(
    "Task Added"
    );


});






// Button actions

document
.getElementById("taskList")
.addEventListener(
"click",
(e)=>{


    const id =
    Number(
    e.target.dataset.id
    );



    if(e.target.classList.contains("delete-btn")){


        manager.deleteTask(id);


    }




    if(e.target.classList.contains("edit-btn")){


        const newTitle =
        prompt(
        "Edit Task"
        );


        if(newTitle){

            manager.updateTask(
                id,
                newTitle
            );

        }


    }




    if(e.target.classList.contains("complete-btn")){


        manager.toggleTask(id);


    }



    saveTasks(
        manager.getTasks()
    );


    ui.render(
        manager.getTasks()
    );


});







document
.getElementById("clearBtn")
.addEventListener(
"click",
()=>{


    manager.clearTasks();


    saveTasks(
        manager.getTasks()
    );


    ui.render([]);

});