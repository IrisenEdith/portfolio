import { profile } from "../data/profile";
import heroImage from "../assets/images/projects/iris-hero.webp";
import heroImageMobile from "../assets/images/projects/iris-hero-680.webp";
function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <span className="subtitle">
  {profile.subtitle}
</span>

        <h1>
  {profile.name}
  <br />
  <span>PASSIE VOOR IT • PROBLEEMOPLOSSER • LEERGIERIG •</span>
</h1>

        <p className="description">
  {profile.intro}
</p>

        <div className="hero-buttons">
    <div className="stats">
        <div>
            <h2>3</h2>
            <span>Live websites</span>
        </div>

        <div>
            <h2>10+</h2>
            <span>AI Tools</span>
        </div>

        <div>
            <h2>100%</h2>
            <span>Motivatie</span>
        </div>
    </div>

    <a href="#portfolio" className="btn-primary">
        Bekijk mijn projecten
    </a>

    <a href="#contact" className="btn-secondary">
        Contact opnemen
    </a>
</div>

</div> {/* <-- hero-content wordt hier afgesloten */}

<div className="hero-image">
    <div className="scan-frame">
        <div className="cpu-chip" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="6" y="6" width="4" height="10" fill="currentColor"/>
                <rect x="18" y="6" width="4" height="10" fill="currentColor"/>
                <rect x="30" y="6" width="4" height="10" fill="currentColor"/>
                <rect x="42" y="6" width="4" height="10" fill="currentColor"/>
                <rect x="54" y="6" width="4" height="10" fill="currentColor"/>
                <rect x="10" y="16" width="44" height="34" rx="4" stroke="currentColor" strokeWidth="2"/>
                <rect x="18" y="24" width="28" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
            </svg>
        </div>
        <div className="scan-beam"></div>
        <img
            className="hero-person"
            src={heroImage}
            srcSet={`${heroImageMobile} 680w, ${heroImage} 1120w`}
            sizes="(max-width: 900px) 340px, 560px"
            alt={profile.name}
            width="1120"
            height="1680"
            fetchpriority="high"
            decoding="async"
        />
    </div>
</div>

</section>
  );
}

export default Hero;