export const alphabet = [
  {
    id: 1, name: "Alef", arabic: "\u0627", transliteration: "a",
    forms: { isolated: "\u0627", initial: "\u0627", medial: "\u0640\u0627", final: "\u0640\u0627" },
    chapter: 1, type: "lunaire",
    description: "Premiere lettre de l'alphabet arabe. Elle ne se lie pas a la lettre suivante. Elle sert souvent de support aux voyelles (hamza). C'est une lettre lunaire (al-qamariyya).",
    words: [
      { arabic: "\u0623\u0633\u062F", transliteration: "asad", meaning: "lion" },
      { arabic: "\u0623\u0631\u0636", transliteration: "ard", meaning: "terre" },
      { arabic: "\u0623\u0645", transliteration: "umm", meaning: "mere" },
    ]
  },
  {
    id: 2, name: "Ba", arabic: "\u0628", transliteration: "b",
    forms: { isolated: "\u0628", initial: "\u0628\u0640", medial: "\u0640\u0628\u0640", final: "\u0640\u0628" },
    chapter: 1, type: "lunaire",
    description: "Deuxieme lettre. Elle a un point en dessous. Elle se prononce comme le 'b' francais. C'est une lettre lunaire.",
    words: [
      { arabic: "\u0628\u0627\u0628", transliteration: "bab", meaning: "porte" },
      { arabic: "\u0628\u064A\u062A", transliteration: "bayt", meaning: "maison" },
      { arabic: "\u0628\u062D\u0631", transliteration: "bahr", meaning: "mer" },
    ]
  },
  {
    id: 3, name: "Ta", arabic: "\u062A", transliteration: "t",
    forms: { isolated: "\u062A", initial: "\u062A\u0640", medial: "\u0640\u062A\u0640", final: "\u0640\u062A" },
    chapter: 1, type: "solaire",
    description: "Troisieme lettre. Elle a deux points au-dessus. Se prononce comme le 't' francais. C'est une lettre solaire : quand elle suit l'article 'al', le 'l' s'assimile (ex: at-tin au lieu de al-tin).",
    words: [
      { arabic: "\u062A\u0641\u0627\u062D", transliteration: "tuffah", meaning: "pomme" },
      { arabic: "\u062A\u0645\u0631", transliteration: "tamr", meaning: "datte" },
      { arabic: "\u062A\u0631\u0627\u0628", transliteration: "turab", meaning: "terre/sol" },
    ]
  },
  {
    id: 4, name: "Tha", arabic: "\u062B", transliteration: "th",
    forms: { isolated: "\u062B", initial: "\u062B\u0640", medial: "\u0640\u062B\u0640", final: "\u0640\u062B" },
    chapter: 1, type: "solaire",
    description: "Se prononce comme le 'th' anglais dans 'think'. Elle a trois points au-dessus. C'est une lettre solaire.",
    words: [
      { arabic: "\u062B\u0639\u0644\u0628", transliteration: "tha'lab", meaning: "renard" },
      { arabic: "\u062B\u0644\u062C", transliteration: "thalj", meaning: "neige" },
      { arabic: "\u062B\u0648\u0628", transliteration: "thawb", meaning: "vetement" },
    ]
  },
  {
    id: 5, name: "Jim", arabic: "\u062C", transliteration: "j",
    forms: { isolated: "\u062C", initial: "\u062C\u0640", medial: "\u0640\u062C\u0640", final: "\u0640\u062C" },
    chapter: 2, type: "lunaire",
    description: "Se prononce comme le 'j' francais dans 'jardin'. Elle a un point en dessous de la courbe. C'est une lettre lunaire.",
    words: [
      { arabic: "\u062C\u0645\u0644", transliteration: "jamal", meaning: "chameau" },
      { arabic: "\u062C\u0628\u0644", transliteration: "jabal", meaning: "montagne" },
      { arabic: "\u062C\u062F\u064A\u062F", transliteration: "jadid", meaning: "nouveau" },
    ]
  },
  {
    id: 6, name: "Ha", arabic: "\u062D", transliteration: "h",
    forms: { isolated: "\u062D", initial: "\u062D\u0640", medial: "\u0640\u062D\u0640", final: "\u0640\u062D" },
    chapter: 2, type: "lunaire",
    description: "Son guttural sourd, comme un 'h' expire fort du fond de la gorge. N'existe pas en francais. C'est une lettre lunaire. Ne pas confondre avec Ha (\u0647).",
    words: [
      { arabic: "\u062D\u0644\u064A\u0628", transliteration: "halib", meaning: "lait" },
      { arabic: "\u062D\u0628", transliteration: "hubb", meaning: "amour" },
      { arabic: "\u062D\u0635\u0627\u0646", transliteration: "hisan", meaning: "cheval" },
    ]
  },
  {
    id: 7, name: "Kha", arabic: "\u062E", transliteration: "kh",
    forms: { isolated: "\u062E", initial: "\u062E\u0640", medial: "\u0640\u062E\u0640", final: "\u0640\u062E" },
    chapter: 2, type: "lunaire",
    description: "Se prononce comme la 'jota' espagnole ou le 'ch' allemand dans 'Bach'. Son guttural fricatif. C'est une lettre lunaire.",
    words: [
      { arabic: "\u062E\u0628\u0632", transliteration: "khubz", meaning: "pain" },
      { arabic: "\u062E\u0631\u0648\u0641", transliteration: "kharuf", meaning: "mouton" },
      { arabic: "\u062E\u0627\u0644", transliteration: "khal", meaning: "oncle maternel" },
    ]
  },
  {
    id: 8, name: "Dal", arabic: "\u062F", transliteration: "d",
    forms: { isolated: "\u062F", initial: "\u062F", medial: "\u0640\u062F", final: "\u0640\u062F" },
    chapter: 2, type: "solaire",
    description: "Se prononce comme le 'd' francais. Elle ne se lie pas a la lettre qui suit. C'est une lettre solaire.",
    words: [
      { arabic: "\u062F\u0627\u0631", transliteration: "dar", meaning: "maison" },
      { arabic: "\u062F\u062C\u0627\u062C", transliteration: "dajaj", meaning: "poulet" },
      { arabic: "\u062F\u0631\u0633", transliteration: "dars", meaning: "lecon" },
    ]
  },
  {
    id: 9, name: "Dhal", arabic: "\u0630", transliteration: "dh",
    forms: { isolated: "\u0630", initial: "\u0630", medial: "\u0640\u0630", final: "\u0640\u0630" },
    chapter: 2, type: "solaire",
    description: "Se prononce comme le 'th' anglais dans 'this' ou 'the' (sonore). Ne se lie pas a la lettre suivante. Lettre solaire.",
    words: [
      { arabic: "\u0630\u0647\u0628", transliteration: "dhahab", meaning: "or" },
      { arabic: "\u0630\u0626\u0628", transliteration: "dhi'b", meaning: "loup" },
      { arabic: "\u0630\u0631\u0629", transliteration: "dhurra", meaning: "mais" },
    ]
  },
  {
    id: 10, name: "Ra", arabic: "\u0631", transliteration: "r",
    forms: { isolated: "\u0631", initial: "\u0631", medial: "\u0640\u0631", final: "\u0640\u0631" },
    chapter: 3, type: "solaire",
    description: "Se prononce comme un 'r' roule (comme en espagnol ou en arabe du Maghreb). Ne se lie pas a la lettre suivante. Lettre solaire.",
    words: [
      { arabic: "\u0631\u062C\u0644", transliteration: "rajul", meaning: "homme" },
      { arabic: "\u0631\u0623\u0633", transliteration: "ra's", meaning: "tete" },
      { arabic: "\u0631\u064A\u062D", transliteration: "rih", meaning: "vent" },
    ]
  },
  {
    id: 11, name: "Zay", arabic: "\u0632", transliteration: "z",
    forms: { isolated: "\u0632", initial: "\u0632", medial: "\u0640\u0632", final: "\u0640\u0632" },
    chapter: 3, type: "solaire",
    description: "Se prononce comme le 'z' francais. Ne se lie pas a la lettre suivante. Lettre solaire.",
    words: [
      { arabic: "\u0632\u0647\u0631\u0629", transliteration: "zahra", meaning: "fleur" },
      { arabic: "\u0632\u064A\u062A", transliteration: "zayt", meaning: "huile" },
      { arabic: "\u0632\u0631\u0627\u0641\u0629", transliteration: "zarafa", meaning: "girafe" },
    ]
  },
  {
    id: 12, name: "Sin", arabic: "\u0633", transliteration: "s",
    forms: { isolated: "\u0633", initial: "\u0633\u0640", medial: "\u0640\u0633\u0640", final: "\u0640\u0633" },
    chapter: 3, type: "solaire",
    description: "Se prononce comme le 's' francais dans 'soleil'. Lettre solaire. Ne pas confondre avec Sad (\u0635) qui est emphatique.",
    words: [
      { arabic: "\u0633\u0645\u0627\u0621", transliteration: "sama'", meaning: "ciel" },
      { arabic: "\u0633\u0645\u0643", transliteration: "samak", meaning: "poisson" },
      { arabic: "\u0633\u0644\u0627\u0645", transliteration: "salam", meaning: "paix" },
    ]
  },
  {
    id: 13, name: "Shin", arabic: "\u0634", transliteration: "sh",
    forms: { isolated: "\u0634", initial: "\u0634\u0640", medial: "\u0640\u0634\u0640", final: "\u0640\u0634" },
    chapter: 3, type: "solaire",
    description: "Se prononce comme le 'ch' francais dans 'chat'. Trois points au-dessus. Lettre solaire.",
    words: [
      { arabic: "\u0634\u0645\u0633", transliteration: "shams", meaning: "soleil" },
      { arabic: "\u0634\u062C\u0631\u0629", transliteration: "shajara", meaning: "arbre" },
      { arabic: "\u0634\u0627\u064A", transliteration: "shay", meaning: "the" },
    ]
  },
  {
    id: 14, name: "Sad", arabic: "\u0635", transliteration: "s (emphatique)",
    forms: { isolated: "\u0635", initial: "\u0635\u0640", medial: "\u0640\u0635\u0640", final: "\u0640\u0635" },
    chapter: 3, type: "solaire",
    description: "Version emphatique du Sin. La langue touche le palais, ce qui donne un son plus 'lourd' et 'sombre'. Lettre solaire.",
    words: [
      { arabic: "\u0635\u0628\u0627\u062D", transliteration: "sabah", meaning: "matin" },
      { arabic: "\u0635\u062F\u064A\u0642", transliteration: "sadiq", meaning: "ami" },
      { arabic: "\u0635\u063A\u064A\u0631", transliteration: "saghir", meaning: "petit" },
    ]
  },
  {
    id: 15, name: "Dad", arabic: "\u0636", transliteration: "d (emphatique)",
    forms: { isolated: "\u0636", initial: "\u0636\u0640", medial: "\u0640\u0636\u0640", final: "\u0640\u0636" },
    chapter: 4, type: "solaire",
    description: "Version emphatique du Dal. Son unique a l'arabe, d'ou le surnom de 'langue du Dad' (lughat ad-dad). Lettre solaire.",
    words: [
      { arabic: "\u0636\u0648\u0621", transliteration: "daw'", meaning: "lumiere" },
      { arabic: "\u0636\u064A\u0641", transliteration: "dayf", meaning: "invite" },
      { arabic: "\u0636\u0641\u062F\u0639", transliteration: "difda'", meaning: "grenouille" },
    ]
  },
  {
    id: 16, name: "Taa", arabic: "\u0637", transliteration: "t (emphatique)",
    forms: { isolated: "\u0637", initial: "\u0637\u0640", medial: "\u0640\u0637\u0640", final: "\u0640\u0637" },
    chapter: 4, type: "solaire",
    description: "Version emphatique du Ta. La langue touche le palais, donnant un 't' plus profond. Lettre solaire.",
    words: [
      { arabic: "\u0637\u0627\u0626\u0631", transliteration: "ta'ir", meaning: "oiseau" },
      { arabic: "\u0637\u0641\u0644", transliteration: "tifl", meaning: "enfant" },
      { arabic: "\u0637\u0639\u0627\u0645", transliteration: "ta'am", meaning: "nourriture" },
    ]
  },
  {
    id: 17, name: "Dhaa", arabic: "\u0638", transliteration: "dh (emphatique)",
    forms: { isolated: "\u0638", initial: "\u0638\u0640", medial: "\u0640\u0638\u0640", final: "\u0640\u0638" },
    chapter: 4, type: "solaire",
    description: "Version emphatique du Dhal. Son tres rare, prononce avec la langue entre les dents et le dos de la langue vers le palais. Lettre solaire.",
    words: [
      { arabic: "\u0638\u0644", transliteration: "dhull", meaning: "ombre" },
      { arabic: "\u0638\u0647\u0631", transliteration: "dhuhr", meaning: "midi" },
      { arabic: "\u0638\u0631\u0641", transliteration: "dharf", meaning: "enveloppe" },
    ]
  },
  {
    id: 18, name: "Ayn", arabic: "\u0639", transliteration: "'ayn",
    forms: { isolated: "\u0639", initial: "\u0639\u0640", medial: "\u0640\u0639\u0640", final: "\u0640\u0639" },
    chapter: 4, type: "lunaire",
    description: "Son guttural sonore produit en contractant la gorge. N'existe pas en francais ni dans la plupart des langues europeennes. C'est une lettre lunaire. Tres important en arabe.",
    words: [
      { arabic: "\u0639\u064A\u0646", transliteration: "'ayn", meaning: "oeil" },
      { arabic: "\u0639\u0631\u0628\u064A", transliteration: "'arabi", meaning: "arabe" },
      { arabic: "\u0639\u0644\u0645", transliteration: "'ilm", meaning: "science" },
    ]
  },
  {
    id: 19, name: "Ghayn", arabic: "\u063A", transliteration: "gh",
    forms: { isolated: "\u063A", initial: "\u063A\u0640", medial: "\u0640\u063A\u0640", final: "\u0640\u063A" },
    chapter: 4, type: "lunaire",
    description: "Se prononce comme un 'r' grasseye parisien ou le 'r' francais standard. Son proche du gargarisme. Lettre lunaire.",
    words: [
      { arabic: "\u063A\u0631\u0641\u0629", transliteration: "ghurfa", meaning: "chambre" },
      { arabic: "\u063A\u0627\u0628\u0629", transliteration: "ghaba", meaning: "foret" },
      { arabic: "\u063A\u062F\u0627\u0621", transliteration: "ghada'", meaning: "dejeuner" },
    ]
  },
  {
    id: 20, name: "Fa", arabic: "\u0641", transliteration: "f",
    forms: { isolated: "\u0641", initial: "\u0641\u0640", medial: "\u0640\u0641\u0640", final: "\u0640\u0641" },
    chapter: 5, type: "lunaire",
    description: "Se prononce comme le 'f' francais. Un point au-dessus. Lettre lunaire.",
    words: [
      { arabic: "\u0641\u064A\u0644", transliteration: "fil", meaning: "elephant" },
      { arabic: "\u0641\u0645", transliteration: "fam", meaning: "bouche" },
      { arabic: "\u0641\u0631\u0627\u0634\u0629", transliteration: "farasha", meaning: "papillon" },
    ]
  },
  {
    id: 21, name: "Qaf", arabic: "\u0642", transliteration: "q",
    forms: { isolated: "\u0642", initial: "\u0642\u0640", medial: "\u0640\u0642\u0640", final: "\u0640\u0642" },
    chapter: 5, type: "lunaire",
    description: "Son produit tres en arriere de la bouche, a la luette. Plus profond que le 'k'. Deux points au-dessus. Lettre lunaire.",
    words: [
      { arabic: "\u0642\u0645\u0631", transliteration: "qamar", meaning: "lune" },
      { arabic: "\u0642\u0644\u0628", transliteration: "qalb", meaning: "coeur" },
      { arabic: "\u0642\u0644\u0645", transliteration: "qalam", meaning: "stylo" },
    ]
  },
  {
    id: 22, name: "Kaf", arabic: "\u0643", transliteration: "k",
    forms: { isolated: "\u0643", initial: "\u0643\u0640", medial: "\u0640\u0643\u0640", final: "\u0640\u0643" },
    chapter: 5, type: "lunaire",
    description: "Se prononce comme le 'k' francais dans 'kiwi'. Lettre lunaire. Ne pas confondre avec Qaf qui est plus profond.",
    words: [
      { arabic: "\u0643\u062A\u0627\u0628", transliteration: "kitab", meaning: "livre" },
      { arabic: "\u0643\u0644\u0628", transliteration: "kalb", meaning: "chien" },
      { arabic: "\u0643\u0628\u064A\u0631", transliteration: "kabir", meaning: "grand" },
    ]
  },
  {
    id: 23, name: "Lam", arabic: "\u0644", transliteration: "l",
    forms: { isolated: "\u0644", initial: "\u0644\u0640", medial: "\u0640\u0644\u0640", final: "\u0640\u0644" },
    chapter: 5, type: "solaire",
    description: "Se prononce comme le 'l' francais. Lettre solaire. Elle fait partie de l'article defini 'al' (\u0627\u0644). Avec les lettres solaires, le Lam de 'al' s'assimile.",
    words: [
      { arabic: "\u0644\u064A\u0644", transliteration: "layl", meaning: "nuit" },
      { arabic: "\u0644\u0628\u0646", transliteration: "laban", meaning: "lait fermente" },
      { arabic: "\u0644\u0648\u0646", transliteration: "lawn", meaning: "couleur" },
    ]
  },
  {
    id: 24, name: "Mim", arabic: "\u0645", transliteration: "m",
    forms: { isolated: "\u0645", initial: "\u0645\u0640", medial: "\u0640\u0645\u0640", final: "\u0640\u0645" },
    chapter: 5, type: "lunaire",
    description: "Se prononce comme le 'm' francais. Lettre lunaire.",
    words: [
      { arabic: "\u0645\u0627\u0621", transliteration: "ma'", meaning: "eau" },
      { arabic: "\u0645\u062F\u0631\u0633\u0629", transliteration: "madrasa", meaning: "ecole" },
      { arabic: "\u0645\u0633\u062C\u062F", transliteration: "masjid", meaning: "mosquee" },
    ]
  },
  {
    id: 25, name: "Nun", arabic: "\u0646", transliteration: "n",
    forms: { isolated: "\u0646", initial: "\u0646\u0640", medial: "\u0640\u0646\u0640", final: "\u0640\u0646" },
    chapter: 6, type: "solaire",
    description: "Se prononce comme le 'n' francais. Un point au-dessus. Lettre solaire.",
    words: [
      { arabic: "\u0646\u0627\u0631", transliteration: "nar", meaning: "feu" },
      { arabic: "\u0646\u062C\u0645", transliteration: "najm", meaning: "etoile" },
      { arabic: "\u0646\u0647\u0631", transliteration: "nahr", meaning: "riviere" },
    ]
  },
  {
    id: 26, name: "Ha", arabic: "\u0647", transliteration: "h",
    forms: { isolated: "\u0647", initial: "\u0647\u0640", medial: "\u0640\u0647\u0640", final: "\u0640\u0647" },
    chapter: 6, type: "lunaire",
    description: "Se prononce comme le 'h' anglais dans 'hello', un souffle leger. Lettre lunaire. Ne pas confondre avec Ha (\u062D) qui est guttural.",
    words: [
      { arabic: "\u0647\u0648\u0627\u0621", transliteration: "hawa'", meaning: "air" },
      { arabic: "\u0647\u062F\u064A\u0629", transliteration: "hadiyya", meaning: "cadeau" },
      { arabic: "\u0647\u0644\u0627\u0644", transliteration: "hilal", meaning: "croissant de lune" },
    ]
  },
  {
    id: 27, name: "Waw", arabic: "\u0648", transliteration: "w/u",
    forms: { isolated: "\u0648", initial: "\u0648", medial: "\u0640\u0648", final: "\u0640\u0648" },
    chapter: 6, type: "lunaire",
    description: "Se prononce comme le 'w' anglais dans 'water'. Sert aussi de voyelle longue 'u' (ou). Ne se lie pas a la lettre suivante. Lettre lunaire.",
    words: [
      { arabic: "\u0648\u0631\u062F", transliteration: "ward", meaning: "rose" },
      { arabic: "\u0648\u0644\u062F", transliteration: "walad", meaning: "garcon" },
      { arabic: "\u0648\u0642\u062A", transliteration: "waqt", meaning: "temps" },
    ]
  },
  {
    id: 28, name: "Ya", arabic: "\u064A", transliteration: "y/i",
    forms: { isolated: "\u064A", initial: "\u064A\u0640", medial: "\u0640\u064A\u0640", final: "\u0640\u064A" },
    chapter: 6, type: "lunaire",
    description: "Se prononce comme le 'y' francais dans 'yaourt'. Sert aussi de voyelle longue 'i'. Deux points en dessous. Lettre lunaire.",
    words: [
      { arabic: "\u064A\u062F", transliteration: "yad", meaning: "main" },
      { arabic: "\u064A\u0648\u0645", transliteration: "yawm", meaning: "jour" },
      { arabic: "\u064A\u0645\u064A\u0646", transliteration: "yamin", meaning: "droite" },
    ]
  },
];

// Voyelles (harakat)
export const vowels = [
  {
    id: "fatha", name: "Fatha", symbol: "\u064E", placement: "au-dessus",
    description: "Petit trait oblique place au-dessus de la lettre. Donne le son 'a' court. Exemple : \u0628\u064E = 'ba'.",
    examples: [
      { arabic: "\u0628\u064E", reading: "ba" },
      { arabic: "\u062A\u064E", reading: "ta" },
      { arabic: "\u0633\u064E", reading: "sa" },
    ]
  },
  {
    id: "kasra", name: "Kasra", symbol: "\u0650", placement: "en-dessous",
    description: "Petit trait oblique place en dessous de la lettre. Donne le son 'i' court. Exemple : \u0628\u0650 = 'bi'.",
    examples: [
      { arabic: "\u0628\u0650", reading: "bi" },
      { arabic: "\u062A\u0650", reading: "ti" },
      { arabic: "\u0633\u0650", reading: "si" },
    ]
  },
  {
    id: "damma", name: "Damma", symbol: "\u064F", placement: "au-dessus",
    description: "Petit 'waw' miniature place au-dessus de la lettre. Donne le son 'ou' court. Exemple : \u0628\u064F = 'bu' (bou).",
    examples: [
      { arabic: "\u0628\u064F", reading: "bu" },
      { arabic: "\u062A\u064F", reading: "tu" },
      { arabic: "\u0633\u064F", reading: "su" },
    ]
  },
  {
    id: "sukun", name: "Sukun", symbol: "\u0652", placement: "au-dessus",
    description: "Petit cercle place au-dessus de la lettre. Indique l'absence de voyelle (la consonne est 'muette'). Exemple : \u0628\u0652 = pas de voyelle apres 'b'.",
    examples: [
      { arabic: "\u0628\u0652", reading: "b" },
      { arabic: "\u062A\u0652", reading: "t" },
      { arabic: "\u0633\u0652", reading: "s" },
    ]
  },
  {
    id: "shadda", name: "Shadda", symbol: "\u0651", placement: "au-dessus",
    description: "Petit 'w' place au-dessus de la lettre. Indique le doublement (gemination) de la consonne. Exemple : \u0628\u0651 = 'bb'. Tres important en arabe.",
    examples: [
      { arabic: "\u0628\u0651", reading: "bb" },
      { arabic: "\u062A\u0651", reading: "tt" },
      { arabic: "\u0633\u0651", reading: "ss" },
    ]
  },
  {
    id: "tanwin_fath", name: "Tanwin Fatha", symbol: "\u064B", placement: "au-dessus",
    description: "Double fatha. Donne le son '-an' a la fin d'un mot. Marque l'indefini a l'accusatif. Exemple : \u0643\u062A\u0627\u0628\u064B\u0627 = 'kitaban'.",
    examples: [
      { arabic: "\u0628\u064B\u0627", reading: "ban" },
      { arabic: "\u062A\u064B\u0627", reading: "tan" },
    ]
  },
  {
    id: "tanwin_kasr", name: "Tanwin Kasra", symbol: "\u064D", placement: "en-dessous",
    description: "Double kasra. Donne le son '-in' a la fin d'un mot. Marque l'indefini au genitif. Exemple : \u0643\u062A\u0627\u0628\u064D = 'kitabin'.",
    examples: [
      { arabic: "\u0628\u064D", reading: "bin" },
      { arabic: "\u062A\u064D", reading: "tin" },
    ]
  },
  {
    id: "tanwin_damm", name: "Tanwin Damma", symbol: "\u064C", placement: "au-dessus",
    description: "Double damma. Donne le son '-un' a la fin d'un mot. Marque l'indefini au nominatif. Exemple : \u0643\u062A\u0627\u0628\u064C = 'kitabun'.",
    examples: [
      { arabic: "\u0628\u064C", reading: "bun" },
      { arabic: "\u062A\u064C", reading: "tun" },
    ]
  },
];

// Lettres solaires et lunaires
export const solarLunarInfo = {
  explanation: "En arabe, l'article defini est 'al' (\u0627\u0644). Les 28 lettres se divisent en deux groupes selon leur comportement avec cet article :",
  solar: {
    name: "Lettres solaires (al-huruf ash-shamsiyya)",
    description: "Quand un mot commence par une lettre solaire, le 'l' de l'article 'al' ne se prononce pas : il s'assimile a la lettre qui suit. Exemple : \u0627\u0644\u0634\u0651\u0645\u0633 se prononce 'ash-shams' (le soleil), pas 'al-shams'.",
    letters: ["\u062A", "\u062B", "\u062F", "\u0630", "\u0631", "\u0632", "\u0633", "\u0634", "\u0635", "\u0636", "\u0637", "\u0638", "\u0644", "\u0646"],
  },
  lunar: {
    name: "Lettres lunaires (al-huruf al-qamariyya)",
    description: "Quand un mot commence par une lettre lunaire, le 'l' de l'article 'al' se prononce normalement. Exemple : \u0627\u0644\u0642\u0645\u0631 se prononce 'al-qamar' (la lune).",
    letters: ["\u0627", "\u0628", "\u062C", "\u062D", "\u062E", "\u0639", "\u063A", "\u0641", "\u0642", "\u0643", "\u0645", "\u0647", "\u0648", "\u064A"],
  },
};

// Prolongement des lettres (Madd)
export const madd = [
  {
    id: "madd_alef", name: "Madd avec Alef", symbol: "\u0627",
    description: "Quand une lettre porte une Fatha (\u064E) et est suivie d'un Alef (\u0627), la voyelle 'a' est prolongee. On dit que c'est un 'a' long. La duree est environ 2 temps.",
    examples: [
      { arabic: "\u0628\u064E\u0627\u0628", reading: "baab", meaning: "porte" },
      { arabic: "\u0643\u064E\u0627\u0646", reading: "kaan", meaning: "il etait" },
      { arabic: "\u0646\u064E\u0627\u0631", reading: "naar", meaning: "feu" },
      { arabic: "\u0633\u064E\u0645\u064E\u0627\u0621", reading: "samaa'", meaning: "ciel" },
    ]
  },
  {
    id: "madd_waw", name: "Madd avec Waw", symbol: "\u0648",
    description: "Quand une lettre porte une Damma (\u064F) et est suivie d'un Waw (\u0648) portant un Sukun, la voyelle 'ou' est prolongee. C'est un 'ou' long.",
    examples: [
      { arabic: "\u0646\u064F\u0648\u0631", reading: "nuur", meaning: "lumiere" },
      { arabic: "\u062F\u064F\u0648\u062F", reading: "duud", meaning: "vers" },
      { arabic: "\u0633\u064F\u0648\u0642", reading: "suuq", meaning: "marche" },
      { arabic: "\u0631\u064F\u0648\u062D", reading: "ruuh", meaning: "ame/esprit" },
    ]
  },
  {
    id: "madd_ya", name: "Madd avec Ya", symbol: "\u064A",
    description: "Quand une lettre porte une Kasra (\u0650) et est suivie d'un Ya (\u064A) portant un Sukun, la voyelle 'i' est prolongee. C'est un 'i' long.",
    examples: [
      { arabic: "\u0643\u064E\u0628\u0650\u064A\u0631", reading: "kabiir", meaning: "grand" },
      { arabic: "\u062C\u064E\u0645\u0650\u064A\u0644", reading: "jamiil", meaning: "beau" },
      { arabic: "\u0637\u064E\u0631\u0650\u064A\u0642", reading: "tariiq", meaning: "chemin" },
      { arabic: "\u0633\u064E\u0639\u0650\u064A\u062F", reading: "sa'iid", meaning: "heureux" },
    ]
  },
  {
    id: "madd_lazim", name: "Madd prolonge (Madd Lazim)", symbol: "\u0640\u0640",
    description: "Quand une lettre de Madd est suivie d'une lettre portant une Shadda ou un Sukun, le prolongement dure 4 a 6 temps au lieu de 2. Ce Madd est obligatoire (lazim) et se retrouve souvent dans le Coran.",
    examples: [
      { arabic: "\u062F\u064E\u0627\u0628\u0651\u0629", reading: "daabba", meaning: "animal/bete" },
      { arabic: "\u062D\u064E\u0627\u062C\u0651", reading: "haajj", meaning: "pelerin" },
      { arabic: "\u0636\u064E\u0627\u0644\u0651\u064A\u0646", reading: "daalliine", meaning: "les egares" },
    ]
  },
];

export const chapters = [
  { id: 1, title: "Lettres simples", description: "Alef, Ba, Ta, Tha : les premieres lettres de l'alphabet" },
  { id: 2, title: "Lettres gutturales", description: "Jim, Ha, Kha, Dal, Dhal : lettres avec points et sons de gorge" },
  { id: 3, title: "Lettres sifflantes", description: "Ra, Zay, Sin, Shin, Sad : sons sifflants et roules" },
  { id: 4, title: "Lettres emphatiques", description: "Dad, Taa, Dhaa, Ayn, Ghayn : sons profonds et emphatiques" },
  { id: 5, title: "Lettres courantes", description: "Fa, Qaf, Kaf, Lam, Mim : lettres tres frequentes" },
  { id: 6, title: "Lettres finales", description: "Nun, Ha, Waw, Ya : dernieres lettres et semi-voyelles" },
  { id: 7, title: "Les voyelles (harakat)", description: "Fatha, Kasra, Damma, Sukun, Shadda et Tanwin" },
  { id: 8, title: "Solaires et Lunaires", description: "Comprendre l'assimilation de l'article 'al'" },
  { id: 9, title: "Le prolongement (Madd)", description: "Allonger les voyelles avec Alef, Waw et Ya" },
];

export const XP_RULES = {
  lesson_complete: 10,
  flashcard_correct: 2,
  flashcard_incorrect: 0,
  quiz_correct: 5,
  quiz_perfect: 20,
  daily_streak: 5,
};

export const LEVELS = [
  { level: 1, name: "Debutant", xpRequired: 0 },
  { level: 2, name: "Apprenti", xpRequired: 50 },
  { level: 3, name: "Eleve", xpRequired: 150 },
  { level: 4, name: "Lecteur", xpRequired: 350 },
  { level: 5, name: "Savant", xpRequired: 700 },
];

export const BADGES = [
  { id: "first_letter", label: "Premiere lettre", icon: "🔤", condition: (s) => s.lettersLearned >= 1 },
  { id: "alphabet_half", label: "Mi-parcours", icon: "🌙", condition: (s) => s.lettersLearned >= 14 },
  { id: "alphabet_full", label: "Alphabet complet", icon: "⭐", condition: (s) => s.lettersLearned >= 28 },
  { id: "streak_7", label: "7 jours de suite", icon: "🔥", condition: (s) => s.streak >= 7 },
  { id: "quiz_perfect", label: "Quiz parfait", icon: "💯", condition: (s) => s.perfectQuizzes >= 1 },
];
