export class User {


    constructor(username){

        this.username=username;

    }



    saveUser(){

        localStorage.setItem(
            "user",
            JSON.stringify(this)
        );

    }




    static getUser(){


        const user =
        localStorage.getItem("user");


        return user
        ? JSON.parse(user)
        : null;


    }



    logout(){

        localStorage.removeItem(
            "user"
        );

    }



}