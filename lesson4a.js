// functions with parameters

function greet(name){
     console.log("Hello",name);
     
}
greet("Joe")
greet("GOAT")

function Fav_County(county){
     console.log("Favourite county",county)
}
Fav_County("Kisumu")
Fav_County("KISII")
Fav_County("Marsabit")

// function to add two numbers
function addition(num1,num2){
    let sum=num1+num2
     console.log(`The sum is ${sum}`)
}
addition(500,500)

function subtract(a,b){
     let subtraction=a-b
     console.log(`The difference is ${subtraction}`)

}
subtract(3424,404)

function divide(b,m){
     let divide=m/b
     console.log(`divide is ${divide}`);
     
}
divide(3000,300)

function modulus(n,h){
     let modulus=n%h
     console.log(`modulus is ${modulus}`);
     
}
modulus(483,49)

function simple_interest(principal,rate,time){
     let simple_interest=principal*rate*time
     console.log(`The simple interest is ${simple_interest}`);
     
}

simple_interest(40000,3/100,4)

function area_square(length){
     let area_square=length*length
     console.log(`The area is ${area_square}`);
     
}
area_square(40)