export default class Task {

    constructor(
        id,
        title,
        dueDate = "",
        priority = "Medium",
        completed = false
    ){

        this.id = id;

        this.title = title;

        this.dueDate = dueDate;

        this.priority = priority;

        this.completed = completed;

        this.createdAt = new Date().toLocaleString();

    }



    toggleComplete(){

        this.completed = !this.completed;

    }


}