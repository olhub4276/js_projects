function generatePassword(){
    const passwordLength = document.getElementById("lengthInput").value;
    const includeLowercase = document.getElementById("lowercaseInput").checked;
    const includeUppercase = document.getElementById("uppercaseInput").checked;
    const includeNumbers = document.getElementById("numsInput").checked;
    const includeSymbols = document.getElementById("symbolsInput").checked;
    const result = document.getElementById("result");

    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_-+=~";

    let allowedChars = "";
    let password = "";

    allowedChars += includeLowercase ? lowercaseChars : "";
    allowedChars += includeUppercase ? uppercaseChars : "";
    allowedChars += includeNumbers ? numberChars : "";
    allowedChars += includeSymbols ? symbolChars : "";

    if(allowedChars.length === 0){
        result.innerHTML = "Password should have at least some symbols";
        return;
    }

    let charsLength = allowedChars.length;
    for(let i = 0; i < passwordLength; i++){
        let randomIndex = Math.floor(Math.random() * charsLength);
        password += allowedChars[randomIndex];
    }

    result.textContent = password;
}

