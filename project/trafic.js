let lights=document.getElementsByClassName('light')
console.log(lights)
let currentLight=0

//initialized first light
lights[currentLight].classList.add('active')
setInterval(()=>{
    changeLight()
},3000)

const changeLight=()=>{
    //turn off the light
    lights[currentLight].classList.remove('active')
    //move to next light
    currentLight++
    //012 intdex only
    if(currentLight>=lights.length){
        currentLight=0
    }

    //turn on the light
    lights[currentLight].classList.add('active')
}

