import illustrationHarryPotter from "../../assets/illustracaoHarry.svg"
import logoHarryPotter from "../../assets/logoHarryPotter.svg"
import "./style.css"

export const Main = () => {
    return (
        <main>
            <img src={illustrationHarryPotter} alt="Personagem Harry Potter" />
            <div className="content-main">
                <img src={logoHarryPotter} alt="Logo Harry Potter" />
                <h1>Bem-vindos ao <span>consumo de API</span> do Harry Potter</h1>
                <p>Aqui você encontra informações sobre os personagens de Harry Potter.</p>
                <div className="container-btn-main">
                    <button className="btn-primary">Veja agora</button>
                    <button className="btn-secondary">Saiba mais</button>
                </div>
            </div>
        </main>
    )
}
