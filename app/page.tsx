import LaunchButton from "./LaunchButton";

const Initiative = () => <p className="initiative">AN INITIATIVE BY <strong>SKYNOVA DRONES</strong> PVT. LTD.</p>;

export default function LandingPage(){return <main className="landing">
  <section className="landing-panel hero-panel">
    <div className="hero-bg" aria-hidden="true"/>
    <div className="drone-corner" role="img" aria-label="SkyNova drone icon"/>
    <Initiative/>
    <div className="hero-copy">
      <p className="powered type-flight">FLIGHT POWERED BY <strong>SKYNOVA DRONES.</strong></p>
      <h1 aria-label="चायNova"><span>चाय</span><i>Nova</i></h1>
      <p className="powered type-ai">INTELLIGENCE POWERED BY <strong>SKYNOVA AI.</strong></p>
    </div>
    <a className="scroll-cue" href="#discover" aria-label="Scroll to discover">⌄</a>
  </section>
  <section id="discover" className="landing-panel discover-panel">
    <video className="discover-video" autoPlay muted loop playsInline poster="/landing-tea.png"><source src="/tea-pour.mp4" type="video/mp4"/></video>
    <div className="video-shade" aria-hidden="true"/>
    <div className="drone-corner" role="img" aria-label="SkyNova drone icon"/>
    <div className="discover-copy"><h2><span>Ready witness a smarter</span><strong>Tea Garden?</strong></h2><LaunchButton/></div>
    <Initiative/>
  </section>
</main>}
