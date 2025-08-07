console.log(console)
console.log(typeof(console))

// json is superset of object useful for transporting data
// object==key vailue pairs
// values in ''/"" except for number ,null and boolean


const person =[{
    name:"Vaishnavi",
    age:33,
    isStudent:true,
    hobbies:["reading","coading","cooking"],
    city:{location:"Grater Noida"},
    nationality:"Indian",
    gender:'male'
},{
    name:'raj',
    hobbies:["sleeping","cycling"],
    city:{location:'ludhiyana'},
    gender:"male"
}]
// console.log(person.age)
// console.log(typeof(person))

// console.log(person)

// document.querySelector('h2').textContent+=person.name
// document.querySelectorAll('h2')[1].textContent+=person.hobbies[1]
// document.querySelectorAll("location")[2].textContent+=person.city.location
document.querySelector('h2').textContent+=person[1].name
document.querySelectorAll('h2')[1].textContent+=person[1].hobbies[0]
document.querySelectorAll('h2')[2].textContent+=person[1].city.location