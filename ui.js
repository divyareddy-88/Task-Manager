export class UI {


    constructor(){

        this.taskList =
        document.getElementById("taskList");


        this.total =
        document.getElementById("total");


        this.completed =
        document.getElementById("completed");


        this.pending =
        document.getElementById("pending");

    }





    render(tasks){


        this.taskList.innerHTML="";



        tasks.forEach(task=>{


            const li =
            document.createElement("li");


            li.className="task-card";



            if(task.completed){

                li.classList.add("done");

            }



            li.innerHTML = `


            <div class="task-info">


            <input type="checkbox"
            ${task.completed ? "checked":""}
            data-id="${task.id}"
            class="complete-btn">


            <h3>${task.title}</h3>


            <p>
            📅 ${task.dueDate || "No Date"}
            </p>


            <span class="priority ${task.priority}">
            ${task.priority}
            </span>


            </div>



            <div class="actions">


            <button 
            class="edit-btn"
            data-id="${task.id}">
            ✏️
            </button>


            <button
            class="delete-btn"
            data-id="${task.id}">
            🗑
            </button>


            </div>


            `;



            this.taskList.appendChild(li);


        });



        this.updateStats(tasks);


    }





    updateStats(tasks){


        this.total.textContent =
        tasks.length;



        const done =
        tasks.filter(
            t=>t.completed
        ).length;



        this.completed.textContent =
        done;



        this.pending.textContent =
        tasks.length - done;


    }



}