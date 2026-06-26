let username;

document.getElementById("submitButton").onclick = function(){
    username = document.getElementById("textInput").value;
    console.log(username);
    document.getElementById("myP").textContent = username;
}

let age = window.prompt("Your age?");
age = Number(age) + 1;
console.log(`Your age ${age}`);

