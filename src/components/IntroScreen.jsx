function IntroScreen({ onStart }) {
  return (
    <section className="hero-card">
      <p className="eyebrow">Built for Ives</p>
      <h1>Ives Personality Studio</h1>
      <p className="hero-copy">
        A clean personality quiz inspired by the idea behind the original reference app, rebuilt as a
        more personal and portfolio-ready version.
      </p>
      <div className="hero-grid">
        <div className="hero-chip">12 reflection prompts</div>
        <div className="hero-chip">4 personality dimensions</div>
        <div className="hero-chip">1 readable result profile</div>
      </div>
      <button className="primary-button" onClick={onStart}>
        Start the reflection
      </button>
      <p className="disclaimer">For self-reflection and UI demo use only, not a clinical assessment.</p>
    </section>
  );
}

export default IntroScreen;
