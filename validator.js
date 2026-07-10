export function validateTask(title){

    if(!title){

        return false;

    }


    if(title.trim().length < 3){

        return false;

    }


    return true;

}



export function validateUser(username,password){


    if(
        username.trim()==="" ||
        password.trim()===""
    ){

        return false;

    }


    return true;

}