"use strict"

let password = document.getElementById("password");
let checkStrength = document.querySelector(".strength-div");

//check the user input to see if it contains a certain character
//show the strength of the password by using a different colors
//and display the strength based on the percentage.

password.oninput = function(){
    let strRegex = [/[0-9]/, /[a-z]/, /[A-Z]/, /[^0-9a-zA-Z]/];
    let percentCheck = ["1%", "25%", "50%", "75%", "100%"];
    let colors = ["#D73F40",  "#e85d04", "#faa307", "#ff9770",  "#008000"]
    let count = 0;
    let passwordVal = password.value;

    strRegex.forEach((item) =>{
        if(item.test(passwordVal)){
            count += 1;
        }
    });

    if(count === 4){
        checkStrength.textContent ="Very Strong password";
    }

    checkStrength.style.width = percentCheck[count];
    checkStrength.style.backgroundColor = colors[count];
}



