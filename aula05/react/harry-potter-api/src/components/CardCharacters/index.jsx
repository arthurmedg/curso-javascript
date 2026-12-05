import illustracaoHarry from "../../assets/illustracaoHarry.svg"
import "./style.css"

export const CardCharacters = ({nome, image}) => {
    return (
        <div className="card">
            <img src={image} alt="Harry Potter" />
            
            <h3>{nome}</h3>
        </div>
    )
}
