const readline = require('readline-sync');
let password;
let isValid;
let hasNum;
let hasUpperCase;
let pwlen;
    
do {
    password = readline.question("Enter a password. "); //user input
    pwlen = password.length; //Find length of password

    if (password === password.toLowerCase) {
        hasUpperCase = false
    }else {
        hasUpperCase = true
    } //check for uppercase letter
    
    for (const char of password){
        for (let i = 0; i < 10; i++){
             if (char == i){
                hasNum = true
             }
        }
    } //check for number in password
    
    if (pwlen >= 8 && hasUpperCase == true && hasNum == true){
        isValid = true
    }else {
        console.log("The password does not meet the requirements.")
    } //checks if all requirements have been met
} while (isValid == undefined);

console.log("You have successfully set your password!");
