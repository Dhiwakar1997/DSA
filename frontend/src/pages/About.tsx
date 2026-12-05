import React from "react";
import "./Home.css";
import "./Page.css";

const places = [
  ["Chennai", "The capital city of Tamil Nadu, known for its rich culture, beaches, and vibrant tech scene"],
  ["Tamil Nadu", "A state in southern India famous for its Dravidian temples, classical music, and literature"],
  ["India", "A diverse country with rich heritage, culture, and a growing technology sector"],
];

const languages = [
  ["Tamil", 90, "4.5/5"],
  ["English", 80, "4.0/5"],
] as const;

const talents = [
  ["Writer", "I write beautiful Tamil poems that capture emotions and stories"],
  ["Singer", "I love to sing songs and express myself through music"],
];

const traits = [
  ["Night Owl", "I thrive in the quiet hours of the night"],
  ["Dim Lights", "I love cozy, softly lit environments"],
  ["Badminton Player", "I enjoy playing badminton for fun and fitness"],
  ["Long Walks", "I love going for long walks to clear my mind"],
];

const social = [
  "I'm friendly with everyone and love meeting new people",
  "I have strong opinions and love deep discussions",
];

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125323.394212!2d80.209011!3d13.082680!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu%2C%20India!5e0!3m2!1sen!2sus!4v1703123456789!5m2!1sen!2sus";

const About: React.FC = () => {
  return (
    <div className="pf">
      <div className="pf-wrap pf-page">
        <div className="pf-label">About me</div>
        <h1>The person behind the blueprint.</h1>
        <p className="pf-lead">
          Get to know me better: where I'm from, what I enjoy, and what drives
          me.
        </p>

        <h2>Where I'm from.</h2>
        <div className="pf-where">
          <div className="pf-map">
            <iframe
              src={MAP_SRC}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Chennai, Tamil Nadu, India"
            ></iframe>
          </div>
          <div className="pf-places">
            {places.map(([name, text]) => (
              <div className="pf-card" key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="pf-journey">
        <div className="pf-wrap">
          <h2>Languages I speak.</h2>
          <div className="pf-grid">
            {languages.map(([name, percent, rating]) => (
              <div className="pf-card pf-lang" key={name}>
                <h3>{name}</h3>
                <div className="pf-bar">
                  <div style={{ width: `${percent}%` }}></div>
                </div>
                <div className="pf-mono">{rating}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pf-off">
        <div className="pf-wrap">
          <h2>Creative talents.</h2>
          <div className="pf-grid">
            {talents.map(([name, text]) => (
              <div className="pf-hobby" key={name}>
                <strong>{name}</strong>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pf-wrap pf-section">
        <h2>Who I am.</h2>
        <div className="pf-grid pf-traits">
          {traits.map(([name, text]) => (
            <div className="pf-card" key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <h2 className="pf-gap">Social side.</h2>
        <div className="pf-grid">
          {social.map((text) => (
            <div className="pf-card pf-tint" key={text}>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
