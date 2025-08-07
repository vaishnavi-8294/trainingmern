console.log("promise")

function jsonDemo(){
const person ={
    name:"Raj",
    age:25,
    isStudent:false,
    hobbies:['reading','wrting','swimming']
}
console.log(typeof(person))
const jsonString = JSON.stringify(person)
console.log("Stringified JSON:" ,jsonString)
console.log(typeof(jsonString))
console.log(jsonString.toUpperCase())
console.log(jsonString.charAt(5))
console.log("the name is",jsonString.substring(9,12))

//convert string to object
const parseobj=JSON.parse(jsonString)
console.log("parsed object is:",parseobj)
console.log(typeof(parseobj))




}


// json
// key n value all are in double quote
const person={
    "name":"Vaishnavi",
    "age":20,
    "hobbies":["Read","swimming","coading"]
}


// json is superset of object
// parse and Stringify