import { Leaf, Mango } from "../components/Mango";
import { Menu } from "../components/Menu";
import { Order } from "../components/Order";
import { months, questions, ripening, season, site } from "../data/site";

const links = [
  ["#order", "Order"],
  ["#season", "Season"],
  ["#ripen", "Ripening"],
  ["#questions", "Questions"],
];
const nav = links.map(([href, text]) => <a key={href} href={href}>{text}</a>);

export default function Page() {
  return (
    <>
      <div className="hero">
        <header>
          <a className="brand" href="#top">{site.name}</a>
          <nav className="wide" aria-label="Main">{nav}</nav>
          <Menu>{nav}</Menu>
        </header>
        <main id="top">
          <div className="copy">
            <h1>{site.title}</h1>
            <p>{site.intro}</p>
            <a className="button" href="#order">Choose a box</a>
          </div>
        </main>
        <svg className="tree" viewBox="0 0 760 720" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">
          <Leaf x={420} y={90} turn={150} size={1.3} dark />
          <Leaf x={560} y={110} turn={75} size={1.5} dark />
          <Leaf x={250} y={130} turn={110} size={1.1} dark />
          <path d="M780 20C640 40 520 110 400 100S250 130 190 170" fill="none" stroke="#5a3a1c" strokeWidth="20" strokeLinecap="round" />
          <path d="M600 70Q606 130 590 170M400 100Q392 190 400 262M230 144Q216 180 220 214" fill="none" stroke="#5a3a1c" strokeWidth="7" />
          <Mango id="m1" x={590} y={166} size={1.2} turn={-6} />
          <Mango id="m2" x={220} y={210} size={0.92} turn={8} />
          <Mango id="m3" x={400} y={258} size={1.42} turn={2} />
          <Leaf x={600} y={66} turn={18} size={0.95} />
          <Leaf x={410} y={96} turn={38} size={0.85} />
          <Leaf x={400} y={98} turn={-152} size={0.9} />
          <Leaf x={196} y={166} turn={158} size={0.8} />
          <Leaf x={224} y={146} turn={62} size={0.6} />
        </svg>
      </div>

      <section id="order" className="mango">
        <h2>Pick your box</h2>
        <Order />
      </section>

      <section id="season" className="white">
        <h2>The picking window is short</h2>
        <p className="lead">We send fruit from about mid-March to early June. The exact weeks move with the weather.</p>
        <div className="season">
          <div className="months" aria-hidden="true">{months.map((m) => <span key={m}>{m}</span>)}</div>
          {season.map((s) => (
            <div key={s.name} className="bar">
              <span>{s.name}</span>
              <div>
                <i
                  className={s.main ? "main" : undefined}
                  style={{
                    left: `${(s.from / months.length) * 100}%`,
                    width: `${((s.to - s.from) / months.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="ripen" className="leaf">
        <h2>Give them a week on the counter</h2>
        <ol>
          {ripening.map((r) => (
            <li key={r.day}>
              <svg viewBox="-10 -34 230 300" aria-hidden="true">
                <path d="M100 0C160 0 208 58 202 132C196 208 142 264 86 257C28 250-6 192 4 126C14 54 48 0 100 0Z" fill={r.colour} />
                <path d="M34 160C24 110 44 52 78 34C62 72 54 116 56 164C56 184 38 182 34 160Z" fill="#fff" opacity=".4" />
                <path d="M100 4Q100-18 112-30" stroke="#c89a5b" strokeWidth="8" fill="none" />
              </svg>
              <b>{r.day}</b>
              <h3>{r.name}</h3>
              <p>{r.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="questions" className="white">
        <h2>Good to know</h2>
        <dl>
          {questions.map((x) => (
            <div key={x.q}>
              <dt>{x.q}</dt>
              <dd>{x.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer>
        <p className="brand">{site.name}</p>
        <p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
        </p>
        <p>Sample business, prices and contact details</p>
      </footer>
    </>
  );
}
