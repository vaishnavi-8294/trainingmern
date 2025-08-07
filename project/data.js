// fetch & promise + api

//promise denotes something that will happen in future
//pending state
//sucess/ failing 
//then / catch
// console.log(Promise)

let p = new Promise((resolve,reject)=>{
    reject("Failiure  not Good")
})
p.then((msg)=>{
    console.log(msg)
}).catch((err)=>{
    console.log(err)

})
 console.log(p)


 // simple promise in action


//  let m= new Promise((resolve ,reject)=>{
//     resolve("Hi i am fine")

//  })
//  m.then((msg)=>{
//     console.log(msg)
//  }).catch((err)=>{
//     console.log(err)
//  })


let mycalc= new Promise((resolve,reject)=>{
    let num=3+8
    if(num==5){
        resolve("sucess")
    }else{
        reject("Failiure")
    }
})
mycalc.then((msg)=>{
    console.log("Good News",msg)
}).catch((err)=>{
    console.log("Oh No",err)
})


fetch("https://jsonplaceholder.typicode.com/users")
.then(res=> res.json())
.then(data=> {
    document.getElementsByTagName('h2')[0].textContent+=data[0].name
    document.getElementsByTagName('h2')[1].textContent+=data[0].email

})