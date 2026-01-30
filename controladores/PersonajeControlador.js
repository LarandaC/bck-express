export const personajesListado = [
    {
        "id": 1,
        "name": "Rick Sanchez",
        "status": "Alive",
        "species": "Human",
        "type": "",
        "gender": "Male",
        "image": "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
    },
    {
        "id": 2,
        "name": "Morty Smith",
        "status": "Alive",
        "species": "Human",
        "type": "",
        "gender": "Male",
        "image": "https://rickandmortyapi.com/api/character/avatar/2.jpeg",
    }]

export function primerPersonaje(peticion, respuesta) {
    respuesta.status(200).json(personajesListado[1])
}

export function segundoPersonaje(peticion, respuesta) {
    respuesta.status(200).json(personajesListado[2])
}

export function todosPersonajes(peticion, respuesta) {
    respuesta.status(200).json(personajesListado)
}

export const guardarPersonaje = (peticion, respuesta) => {
    const {
        nombre,
        estado,
        especie,
        imagen
    } = peticion.body 
    personajesListado.push({
        id: personajesListado.length + 1,
        name: nombre,
        status: estado,
        species: especie,
        image: imagen
    })
    respuesta.status(201).json({
        mensaje: "Personaje agregado",
        nombre: nombre
    })
}