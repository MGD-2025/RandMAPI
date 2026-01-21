const CharactersContainer= document.getElementById ('CharactersContainer')
const API_URL ='http://localhost:3000/characters/'
const button = document.getElementById('button')
const searchInput = document.getElementById('searchInput')

button.addEventListener("click", async ()=>{
    const serachValue = searchInput.value.trim()
    if (serachValue){
        const characters= await fetchByName(serachValue)
        renderCharacters(characters)
    }
})

const fetchAllChahracters = async () => {
    try{
        const response = await fetch (API_URL)
        const data = await response.json()
        return data

    }catch (error){
        console.log(error)
    }
}


const fetchByName = async (name) => {
    try{
        const response = await fetch (`${API_URL}/${name}`)
        const data = await response.json()
        return data

    }catch (error){
        console.log(error)
    }
}

const renderCharacters = (characters) => {
const result = characters.map(character => {
    const template = `
    <li>
    <h3>Name:${character.name} </h3>
    <p>Status:${character.status} </p>
    <p>Species:${character.species} </p>
    <p>gender: ${character.gender} </p>
    <p>origin: ${character.origin.name}</p>
    <img src=${character.image} alt=${character.name}>
    </li>
   `
   return template
   })
   CharactersContainer.innerHTML= result.join('')
}

const loadAllCharacters = async () =>{
    const characters = await fetchAllChahracters()
    renderCharacters(characters)
}


loadAllCharacters()

