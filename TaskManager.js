export default class TaskManager {


    constructor(){

        this.tasks = [];

    }



    addTask(task){

        this.tasks.push(task);

    }



    deleteTask(id){

        this.tasks =
        this.tasks.filter(
            task => task.id !== id
        );

    }



    updateTask(id,newTitle){

        const task =
        this.tasks.find(
            task => task.id === id
        );


        if(task){

            task.title = newTitle;

        }

    }



    toggleTask(id){

        const task =
        this.tasks.find(
            task => task.id === id
        );


        if(task){

            task.toggleComplete();

        }

    }



    getTasks(){

        return this.tasks;

    }



    clearTasks(){

        this.tasks = [];

    }



    getCompletedTasks(){

        return this.tasks.filter(
            task => task.completed
        );

    }



    getPendingTasks(){

        return this.tasks.filter(
            task => !task.completed
        );

    }



}