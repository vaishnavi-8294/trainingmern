// function myData(){
//     let pImage= document.getElementById("poke").value.toLowerCase()
//     console.log(pImage)



// fetch(`https://pokeapi.co/api/v2/pokemon/${pImage}`)
// .then(response=>{
//     if(!response.ok){
//         throw new Error(`pokemon not found :${pImage}`)
//     }
//     return(response.json())
// })
// .then(data=> {console.log(data.sprites.front_default)
// // .then(res=>res.json())
// let photo = document.getElementById('p');
// photo.src = data.sprites.front_default;
// photo.style.display = 'block';

// })
// .catch(error=>console.log(error))
// }

function myData() {
    let pImage = document.getElementById("poke").value.toLowerCase();
    let photo = document.getElementById('p');
    console.log(pImage);

    fetch(`https://pokeapi.co/api/v2/pokemon/${pImage}`)
        .then(response => response.json()

            // // if (!response.ok) {
            //     throw new Error(`Pokemon not found: ${pImage}`);
            // }
            // return response.json();
        )
        .then(data => {
            console.log(data.sprites.front_default);
            
            photo.src = data.sprites.front_default;
            photo.style.display = 'block';
        })
        .catch(error => console.log(error));
}
