import logoGitHub from "../../assets/logoGitHub.svg"
import "./style.css"

export const Header = () => {
    return (
        <header>
            <span>Arthur Medina</span>
            <img src={logoGitHub} alt="" />
        </header>
    )
}