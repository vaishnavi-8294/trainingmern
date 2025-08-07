x=document.querySelector("div")
console.log(x)
function changecolor(){
    if( x.style.background=='black'){
         x.style.background='yellow'

    }else if( x.style.background=='yellow'){
         x.style.background='blue';

    }else if( x.style.background=='blue'){
         x.style.background='green'
    }else{
         x.style.background='black';
    }
   
}