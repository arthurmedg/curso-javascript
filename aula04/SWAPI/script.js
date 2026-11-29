const person_image = document.getElementById("person-image")
const person_height = document.getElementById("person-height")
const person_name = document.getElementById("person-name")
const person_mass = document.getElementById("person-mass")
const person_hair = document.getElementById("person-hair")
const person_birth = document.getElementById("person-birth")
const btn_search = document.getElementById("btn-search")
const input_search = document.getElementById("input-search")
const btn_prev = document.getElementById("btn-prev")
const btn_next = document.getElementById("btn-next")

let personID = 1

const searchPerson = (person) => {
    fetch(`https://swapi.info/api/people`)
    .then((res) => res.json())
    .then((data) => {
        console.log(data)

        const found = data.find((item) => {
            const realId = item.url.replace("https://swapi.info/api/people/", "")
            
            if (typeof person === "number") {
                return realId == person
            }
            return item.name.toLowerCase().includes(person.toLowerCase())
        })

        const id = Number(found.url.replace("https://swapi.info/api/people/", ""))

        person_image.src = `https://starwarsgallery.netlify.app/assets/people/${id}.jpg`
        person_name.innerText = found.name
        person_height.innerText = `${found.height} cm`
        person_mass.innerText = `${found.mass} kg`
        person_hair.innerText = found.hair_color
        person_birth.innerText = found.birth_year
        personID = id
    })
    .catch((err) => {
        alert("Personagem não encontrado!")
    })
}

btn_search.addEventListener("click", (e) => {
    e.preventDefault()
    searchPerson(input_search.value)
})

btn_next.addEventListener("click", () => {
    personID++
    if (personID === 17) personID = 18 // index 17 inexistente na API
    searchPerson(personID)
})

btn_prev.addEventListener("click", () => {
    if (personID > 1) {
        personID--
        if (personID === 17) personID = 16
        searchPerson(personID)
    }
})

searchPerson(personID)