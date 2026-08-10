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
            <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="2" width="4" height="10" fill="currentColor"/>
                <rect x="24" y="2" width="4" height="10" fill="currentColor"/>
                <rect x="38" y="2" width="4" height="10" fill="currentColor"/>
                <rect x="52" y="2" width="4" height="10" fill="currentColor"/>
                <rect x="66" y="2" width="4" height="10" fill="currentColor"/>
                <rect x="10" y="68" width="4" height="10" fill="currentColor"/>
                <rect x="24" y="68" width="4" height="10" fill="currentColor"/>
                <rect x="38" y="68" width="4" height="10" fill="currentColor"/>
                <rect x="52" y="68" width="4" height="10" fill="currentColor"/>
                <rect x="66" y="68" width="4" height="10" fill="currentColor"/>
                <rect x="2" y="10" width="10" height="4" fill="currentColor"/>
                <rect x="2" y="24" width="10" height="4" fill="currentColor"/>
                <rect x="2" y="38" width="10" height="4" fill="currentColor"/>
                <rect x="2" y="52" width="10" height="4" fill="currentColor"/>
                <rect x="2" y="66" width="10" height="4" fill="currentColor"/>
                <rect x="68" y="10" width="10" height="4" fill="currentColor"/>
                <rect x="68" y="24" width="10" height="4" fill="currentColor"/>
                <rect x="68" y="38" width="10" height="4" fill="currentColor"/>
                <rect x="68" y="52" width="10" height="4" fill="currentColor"/>
                <rect x="68" y="66" width="10" height="4" fill="currentColor"/>
                <rect x="12" y="12" width="56" height="56" rx="4" stroke="currentColor" strokeWidth="2"/>
                <rect x="24" y="24" width="32" height="32" rx="2" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.5"/>
                <text x="40" y="44" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor" fontFamily="Arial, sans-serif">CPU</text>
            </svg>
        </div>
        <div className="connector-beam"></div>
        <div className="photo-frame">
            <span className="frame-corner corner-tl"></span>
            <span className="frame-corner corner-tr"></span>
            <span className="frame-corner corner-bl"></span>
            <span className="frame-corner corner-br"></span>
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
</div>

</section>
  );
}

export default Hero;