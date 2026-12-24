import { studio, services } from "../lib/data";

const chat = (text) =>
  `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(text)}`;

export default function Home() {
  return (
    <main>
      <header className="hero">
        <div>
          <h1>{studio.name}</h1>
          <p>{studio.tagline}</p>
          <a className="btn" href={chat("Hi, I want to book an appointment")}>Book on WhatsApp</a>
        </div>
        <video src="/hero.mp4" poster="/hero.jpg" autoPlay muted loop playsInline />
      </header>
      <section>
        <h2>Services and packages</h2>
        <div className="grid">
          {services.map((s) => (
            <article key={s.name}>
              {s.image ? <img src={s.image} alt={s.name} /> : <div className="ph">Photo coming soon</div>}
              <h3>{s.name}</h3>
              <ul>
                {s.packages.map(([n, p]) => (
                  <li key={n}><span>{n}</span><strong>{p}</strong></li>
                ))}
              </ul>
              <a href={chat(`Hi, I want to know about ${s.name}`)}>Ask about {s.name.toLowerCase()}</a>
            </article>
          ))}
        </div>
      </section>
      <footer>{studio.name}</footer>
    </main>
  );
}
