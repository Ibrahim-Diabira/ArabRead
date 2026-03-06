import { NavLink } from 'react-router-dom';
import { BookOpen, Home, Brain, HelpCircle, BarChart3, Menu, X } from 'lucide-react';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { to: '/', icon: <Home size={18} />, label: 'Accueil' },
    { to: '/lessons', icon: <BookOpen size={18} />, label: 'Lecons' },
    { to: '/flashcards', icon: <Brain size={18} />, label: 'Flashcards' },
    { to: '/quiz', icon: <HelpCircle size={18} />, label: 'Quiz' },
    { to: '/progress', icon: <BarChart3 size={18} />, label: 'Progression' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">🕌</span>
        <span className="navbar-title">ReadArabWithIb</span>
      </div>
      <button className="navbar-hamburger" onClick={() => setOpen(!open)}>
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
      <div className={`navbar-links ${open ? 'open' : ''}`}>
        {links.map(l => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>
            {l.icon} {l.label}
          </NavLink>
        ))}
        <ThemeToggle />
      </div>
    </nav>
  );
}
