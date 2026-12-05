import { useState } from "react"
import { CardCharacters } from "../CardCharacters"
import "./style.css"

export const SectionCharacter = () => {

    const [nome, setNome] = useState()
    const [image, setImage] = useState()

    fetch("https://potterapi-fedeperin.vercel.app/pt/characters")
    .then((res) => res.json())
    .then((data) => {
        setNome(data[1].fullName) // "fullName" função da API consumida
        setImage(data[1].image)
    })
    
    return (
        <section className="section-characters">
            <h2>Nossos <span>Personagens</span></h2> 
            
            <div className="cards-group">
                <CardCharacters nome={nome} image={image}/>
                <CardCharacters nome="Hermione" />
            </div>
        </section>
    )
}