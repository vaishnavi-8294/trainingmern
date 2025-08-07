let age =40
while(age<51){
    age+=3
}
console.log(age)
console.log("_______")


for(i=2;i<7;i++){
    for(j=1;j<11;j++){
        console.log(i+"x"+j+"="+i*j)
    }
    console.log("--------")
}

const fruit=['apple','banana','mango','grapes']
console.log(fruit)
x=fruit.pop()
console.log(x)
console.log(fruit)
fruit.push("orange")
console.log(fruit)


fruit.shift()
console.log(fruit)

fruit.unshift("kivi")
console.log(fruit)
z=fruit.reverse()
console.log(z)



function myotp(){
    let otp=""
    for(i=0;i<6;i++){
        // otp+=Math.floor(Math.random()*10)
        Math.ceil
    }
    console.log(otp)
    document.querySelector('span').textContent=otp
}
