const lista = document.getElementById("lista");
const personajesContainer = document.getElementById('personajes');
const favoritosContainer = document.getElementById('favoritos');
const titulo = document.querySelector(".titulo");

const listaGuardada = localStorage.getItem('listaSeleccionada') || 'rickandmorty';
lista.value = listaGuardada;
let favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];


const obtenerPersonajes = async (api) => {
  let url = '';
  if (api === 'rickandmorty') {
    url = "https://rickandmortyapi.com/api/character"
  } else if (api === 'disney') {
    url = "https://api.disneyapi.dev/character"
  }

  try {
    const response = await fetch(url)
    const data = await response.json()
    if (api === 'rickandmorty') {
      return data.results.map(personaje => ({
        id: personaje.id,
        nombre: personaje.name,
        imagen: personaje.image
      }));
    } else {
      return data.data.slice(0, 20).map(personaje => ({
        id: personaje._id,
        nombre: personaje.name,
        imagen: personaje.imageUrl
      }))

    }
  } catch (error) {
    console.error('Error al cargar personajes:', error);
    return [];
  }

}

const mostrarPersonajes = async (api) => {
  titulo.textContent = api === 'rickandmorty' ? 'Rick And Morty' : 'Disney';

  personajesContainer.innerHTML = "<p>... Cargando</p>";


  const personajes = await obtenerPersonajes(api);
  personajesContainer.innerHTML = "";

  personajes.forEach(personajes => {
    const div = document.createElement('div');
    const enFavoritos = favoritos.some(fav => fav.id === personajes.id);
    const textoBoton = enFavoritos ? 'Quitar de Favoritos' : 'Agregar a Favoritos';

    div.innerHTML = `
      <div class="personajes" >
      
      <img   src="${personajes.imagen}" alt="${personajes.nombre}" width="150"><br>
      <strong>${personajes.nombre}</strong><br>
      <button data-id="${personajes.id}">${textoBoton}</button>
      </div >
    `;
    const boton = div.querySelector('button');
    boton.addEventListener('click', () => toggleFavorito(personajes, boton));
    personajesContainer.appendChild(div);
  })
}


const mostrarFavoritos = () => {
  favoritosContainer.innerHTML = ""
  if (favoritos.length === 0) {
    favoritosContainer.innerHTML = '<p>No hay favoritos.</p>';
    return;
  }
  favoritos.forEach(fav => {
    const div = document.createElement('div');
    div.innerHTML = `
      <div class="favoritos" >
      
      <img src="${fav.imagen}" alt="${fav.nombre}" width="150"><br>
      <strong>${fav.nombre}</strong><br>
      <button data-id="${fav.id}">Quitar de Favoritos</button>
      </div>
        `;

    const boton = div.querySelector('button');
    boton.addEventListener('click', () => toggleFavorito(fav, boton));
    favoritosContainer.appendChild(div);
  });
}

const toggleFavorito = (personaje, boton) => {
  const index = favoritos.findIndex(fav => fav.id === personaje.id);
  if (index === -1) {
    favoritos.push(personaje);
    boton.textContent = "Quitar de Favoritos";
  } else {
    favoritos.splice(index, 1);
    boton.textContent = "Agregar a Favoritos";
  }
  localStorage.setItem('favoritos', JSON.stringify(favoritos));
  mostrarFavoritos();
}


lista.addEventListener("change", () => {
  const seleccion = lista.value;
  localStorage.setItem('listaSeleccionada', seleccion);
  mostrarPersonajes(seleccion);
})

mostrarPersonajes(listaGuardada);
mostrarFavoritos();