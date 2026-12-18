export function Navbar() {
    return(
        <header>
        <nav>
            <div classNameName="left pc">
                <ul>
                    <a href="/projetcs"><li className="project-link">Projets</li></a>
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
        </nav>
    </header>
    );
}