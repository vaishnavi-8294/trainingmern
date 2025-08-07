// function greetme(name){
//     const message=new Promise((resolve,reject)=>{
//         if(name){
//             resolve("Good Morning",name)
//         }else{
//             reject("No name passed")
//         }

//     })
//     console.log(message)
// }
// greetme("hello")


async function greetme(name) {
    const msg=await new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(name){
                resolve("Good Morning"+name)
            }else{
                reject("No Name Passed")
            }
        },2000)
    })
    console.log(msg);
    
}
greetme("prince")

console.log("start")//1
setTimeout(()=>{
    console.log("Time out")  //4
})
Promise.resolve()
.then(()=>{
    console.log("Promise") //3
})
console.log("end") //2