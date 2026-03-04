// functions with parameters

const greet=(name)=>{
     console.log("Hellow",name);
     
}
greet("Joe")
greet("Ango")

const county=(kaunti)=>{
     console.log("Favourite county is",kaunti);
     
}

county("Busia")
county("Kisii")
county("Rurano")

//function to add two numbers

const add=(num1,num2)=>{
     sum=num1+num2
     console.log(`The answer is ${sum}`)

     
}
add(900,55)



// fucntion to minus
const minus=(num1,num2)=>{
     subtract=num1-num2
     console.log(`The answer is ${subtract}`)

     
}
minus(900,55)

// function for modukus
const modulus=(num1,num2)=>{
     modulee=num1%num2
     console.log(`The answer is ${modulee}`)

     
}
modulus(900,55)


//function for divisoin
const division=(num1,num2)=>{
     divide=num1/num2
     console.log(`The answer is ${divide}`)

     
}
division(900,55)

//fucniton for simple interest
const SI=(principal,rate,time)=>{
     simple_interest=principal*rate/100*time
     console.log(`The answer is ${simple_interest}`)

     
}
SI(900,55,5)


//fnciton for bmi
const BMI=(weight,height)=>{
     bmi=weight/(height*height)
     console.log(`The answer is ${bmi}`);
     
}

BMI(78,1.82)

//fucntion for area of triangle
const area_of_triangle=(Base,height)=>{
     area=Base*height*1/2
     console.log(`The answer is ${area}`);
     
}
area_of_triangle(12,5)

//function for area of a circle
const area_of_circle=(pie,radius)=>{
     area=pie*radius*radius
     console.log(`The answer is ${area}`);
     

}
area_of_circle(22/7,7)