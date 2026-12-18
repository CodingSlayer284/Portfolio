export function Navbar() {
    return(
        <header>
        <nav>
            <div className="left pc">
                <ul>
                    <a href="/projects"><li className="project-link">Projets</li></a>
                    <a href="/about"><li className="about-link">À propos</li></a>
                    <a href="/contact"><li className="contact-link">Contact</li></a>
                </ul>
            </div>
            <div className="center">
                <a href="/"><h1>Otavio Jourdant</h1></a>
            </div>
            <div className="right pc">
                <ul>
                    <a href="/mail"><li className="mail-link"><img src="img/Icon.svg" alt=""/></li></a>
                    <a href="/github"><li className="github-link"><img src="img/Github.svg" alt=""/></li></a>
                    <a href="/insta"><li className="instagram-link"><img src="img/Instagram.svg" alt=""/></li></a>
                </ul>
            </div>
            <div className="mobile burgeer">
                 <input type="checkbox" id="burger"/>

    <label for="burger" className="burger">
        <span></span>
        <span></span>
        <span></span>
    </label>

    <nav className="fullscreen-menu">
        <a href="#accueil">Accueil</a>
        <a href="#projets">Projets</a>
        <a href="#contact">Contact</a>
        <a href="#about">À propos</a>
    </nav>
            </div>
        </nav>
    </header>
    );
}