const buttonLogIn = document.querySelector(".button-login")
const headerLogin = document.querySelector(".header-login")


buttonLogIn.addEventListener("click", function() {

  const inputLogin = document.querySelector(".input-login")
  const inputValue = inputLogin.value;
  
  alert(`Hola ${inputValue}`)
  
  const user = document.createElement('div');
  user.className = 'user-welcome';
  user.textContent = `${inputValue}`;

  const buttonLogOut = document.createElement("button");
    buttonLogOut.textContent = 'Cerrar sesión';
  
  headerLogin.innerHTML="";
  headerLogin.appendChild(user)
  headerLogin.appendChild(buttonLogOut)  
  


})


const peliculas= [
    {
        id: 1,
        titulo: "Matrix",
        imagen: "./images/matrix.jpg",
        votos: 0
    },
    {
        id: 2,
        titulo: "El Padrino",
        imagen: "./images/el-padrino.jpg",
        votos: 0
    },
    {
        id: 3,
        titulo: "Pulp Fiction",
        imagen: "./images/pulp-fiction.jpg",
        votos: 0
    }
]

const peliculasContainer = document.querySelector(".pelicula-container")
const peliculaMasVotada  = document.querySelector(".pelicula-mas-votada")

const mostrarPeliculas = () => {
  peliculasContainer.innerHTML = ""

  peliculas.forEach(pelicula => {
    const peliculaItem = document.createElement("div");

   
    peliculaItem.innerHTML = `
    <div class="pelicula-item" >
    <img src="${pelicula.imagen}"  alt="${pelicula.name}">
    <div class="pelicula-description" 
    <h3>${pelicula.titulo}</h3>
      <p>Votos: <span id="votos-${pelicula.id}">${pelicula.votos}</span></p>
        <button class="button" onclick="votar(${pelicula.id})">Votar</button>
    </div>
    </div>
    `;
    peliculasContainer.appendChild(peliculaItem)
  })


}

const votar = (idPelicula) => {
    const pelicula = peliculas.find(p => p.id === idPelicula);
    if (pelicula) {
        pelicula.votos++;
        
        const votosElement = document.getElementById(`votos-${idPelicula}`);
        if (votosElement) {
            votosElement.textContent = pelicula.votos;
        }
        
        actualizarMasVotada();
    }
}

function actualizarMasVotada() {
    const masVotada = peliculas.reduce((max, pelicula) => {
        return pelicula.votos > max.votos ? pelicula : max;
    }, peliculas[0]);
    
    const empate = peliculas.filter(p => p.votos === masVotada.votos).length > 1;
    
    if (masVotada.votos === 0) {
        peliculaMasVotada.textContent = "-";
    } else if (empate) {
        peliculaMasVotada.textContent = "Empate entre varias películas";
    } else {
        peliculaMasVotada.textContent = `${masVotada.titulo} (${masVotada.votos} votos)`;
    }
}

mostrarPeliculas()