import { useNavigate } from 'react-router-dom';
import { alphabet } from '../data/alphabet';
import AudioButton from '../components/AudioButton';

const demoLetters = alphabet.slice(0, 6);
const demoWords = [
  { arabic: "\u0633\u064E\u0644\u0627\u0645", transliteration: "salam", meaning: "paix" },
  { arabic: "\u0643\u0650\u062A\u0627\u0628", transliteration: "kitab", meaning: "livre" },
  { arabic: "\u0634\u064E\u0645\u0652\u0633", transliteration: "shams", meaning: "soleil" },
  { arabic: "\u0642\u064E\u0645\u064E\u0631", transliteration: "qamar", meaning: "lune" },
  { arabic: "\u0645\u064E\u0627\u0621", transliteration: "ma'", meaning: "eau" },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-profile">
          <img src="/assets/ibrahim.jpg" alt="Ibrahim Diabira" className="profile-photo" />
          <div className="hero-text">
            <h1>Ibrahim Diabira</h1>
            <p className="hero-subtitle">Élève Ingénieur ENSAE</p>
            <p className="hero-tagline">C'est le mois béni de Ramadan et tu veux apprendre à lire l'arabe ? Tu es au bon endroit !</p>
            <button className="cta-button" onClick={() => navigate('/lessons')}>
              Commencer gratuitement →
            </button>
          </div>
        </div>
        <div className="hero-decoration">
          <span className="hero-arabic-bg">ب</span>
        </div>
      </section>

      <section className="home-stats">
        <div className="stat-card">
          <span className="stat-number">28</span>
          <span className="stat-label">Lettres</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">9</span>
          <span className="stat-label">Chapitres</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">5</span>
          <span className="stat-label">Niveaux</span>
        </div>
      </section>

      <section className="home-demo">
        <h2>Clique sur une lettre pour l'entendre</h2>
        <div className="demo-letters">
          {demoLetters.map(l => (
            <div key={l.id} className="demo-letter">
              <span className="demo-arabic">{l.arabic}</span>
              <AudioButton arabicText={l.arabic} />
              <span className="demo-name">{l.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="home-words">
        <h2>Lis tes premiers mots en arabe</h2>
        <div className="demo-words">
          {demoWords.map((w, i) => (
            <div key={i} className="demo-word-card">
              <span className="demo-word-arabic">{w.arabic}</span>
              <AudioButton arabicText={w.arabic} />
              <span className="demo-word-translit">{w.transliteration}</span>
              <span className="demo-word-meaning">{w.meaning}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="home-how">
        <h2>Comment ca marche ?</h2>
        <div className="how-steps">
          <div className="how-step">
            <span className="step-num">1</span>
            <h3>Apprends les lettres</h3>
            <p>Decouvre chaque lettre, ses formes, sa prononciation et des mots exemples.</p>
          </div>
          <div className="how-step">
            <span className="step-num">2</span>
            <h3>Decouvre les voyelles</h3>
            <p>Les harakat donnent leur son aux consonnes : fatha, kasra, damma...</p>
          </div>
          <div className="how-step">
            <span className="step-num">3</span>
            <h3>Revise et teste-toi</h3>
            <p>Flashcards avec repetition espacee et quiz gamifies pour ancrer tes connaissances.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
