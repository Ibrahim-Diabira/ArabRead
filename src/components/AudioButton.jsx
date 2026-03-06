import { Volume2 } from 'lucide-react';
import { useState } from 'react';

export default function AudioButton({ arabicText, label }) {
  const [playing, setPlaying] = useState(false);

  const play = (e) => {
    e.stopPropagation();
    if (playing) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(arabicText);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.7;
    utterance.onstart = () => setPlaying(true);
    utterance.onend = () => setPlaying(false);
    utterance.onerror = () => setPlaying(false);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button className={`audio-btn ${playing ? 'audio-playing' : ''}`} onClick={play} aria-label="Ecouter">
      <Volume2 size={20} />
      {label && <span className="audio-label">{label}</span>}
    </button>
  );
}
