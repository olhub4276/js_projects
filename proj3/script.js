const submitBtn = document.getElementById("submitBtn");
const cashInput = document.getElementById("cashInput");
const resultP = document.getElementById("resultP");
const visaBtn = document.getElementById("visaBtn");
const masterCardBtn = document.getElementById("masterCardBtn");
const payPalBtn = document.getElementById("payPalBtn");

let payMethod;

if(payPalBtn.checked){
    payMethod = "PayPal";
}
else if(visaBtn.checked){
    payMethod = "Visa";
}
else{
    payMethod = "MasterCard";
}

submitBtn.onclick = function(){
    if(!Number.isNaN(Number(cashInput.value)))
    {
        resultP.textContent = `You've payed ${cashInput.value}$ by ${payMethod}`;
    }
    else{
        resultP.textContent = `You've entered incorrent cash amount`;
    }
};

let fruits = ["apple", "coconut", "banana"];
fruits.sort().reverse();

for(let fruit of fruits){
    console.log(fruit);
}

console.log(...fruits);

logFoods(17, ...fruits);

function logFoods(number, ...foods){
    console.log(...foods);
    console.log(`You are ${number} y.o.`);
}

const person = {
    name: "Garry",
    age: 2,
    job: "unemployed"
}

for(const key in person){
    console.log(key);
}

class Person{
    constructor(id, name, age, job){
        this.id = id;
        this.name = name;
        this.age = age;
        this.job = job;
    }
}

console.log(new Person(23754, "Stan Edgar", 40, "Vought CEO"));