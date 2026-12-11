import bowSmall from "../assets/bow-small.png";

export default function Header() {
    return (
        <header className="header">
            <a className="logo" href="index.html">
                <img className="logo-bow" src={bowSmall} alt="" />
                Учебный проект
            </a>
        </header>
    );
}
