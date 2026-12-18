import { Navbar } from "../components/Navbar"
import "../App.css"

export default function Home(){

    const goGithub = () => {
        window.open("https://github.com/CodingSlayer284");
    }

    return(
        <>
        <Navbar/>
        <section className="hero">
        <img draggable="false" src="img/kayak.png" className="pc" alt="" />
        <img draggable="false" src="img/kayak-mobile.jpg" className="mobile" alt="" />
        <h1>Développeur web et kayakiste</h1>
        </section>
    <section className="about" id="about">
        <h1>à propos</h1>
        <div className="cards">
            <div className="card">
                <h1>Développement web</h1>
                <p>Je conçois des sites web de a à z : du design figma jusqu'au code en HTML, CSS, JavaScript et React</p>
                <ul className="billes">
                    <li>HTML</li>
                    <li>CSS</li>
                    <li>JS</li>
                    <li>ReactJs</li>
                </ul>
            </div>
            <div className="card">
                <h1>Canoë Kayak</h1>
                <p>Athlète de niveau N3 en kayak et canoë slalom au club de saint maurice de gourdans</p>
                <ul className="billes">
                    <li>KAYAK</li>
                    <li>CANOË</li>
                    <li>N3</li>
                    <li>CKSMG</li>
                </ul>
            </div>
        </div>
    </section>
    <section className="projects">
        <h1>Mes Travaux</h1>
        <button onClick={goGithub}>Voir mes projets</button>
    </section>
    <footer id="footer">
        <div>
<div className="left">
            <h1>à vous de jouer</h1>
            <a target="_blank" href="mailto:otavio.jourdant@mail.com">otavio.jourdant@mail.com</a>
        </div>
        <div className="right">
            <ul>
                <a className="pasS" href="/github"><li className="github-link"><img src="img/Github(1).svg" alt="" />Github</li></a>
                <a className="pasS" href="/insta"><li className="instagram-link"><img src="img/Instagram(1).svg" alt="" />Instagram</li></a>
            </ul>
        </div>
        </div>
        
        <hr/>
        <div className="bottom">
            <p>© 2026 Otavio Jourdant</p>
        </div>
    </footer>
        </>
    );
}