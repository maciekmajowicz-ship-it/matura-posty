// Ustawienia trzech profili. Nazwy kont (handle) zmień, gdy założysz konta na Instagramie.
export const PRZEDMIOTY = {
  matma: {
    nazwa: "Matma na maturę",
    handle: "@matma.matura",
    seria: "MATMA",
    emoji: "📐",
    kolory: { tlo: "#0a0f2e", tlo2: "#1b2470", akcent: "#c6ff3d", akcent2: "#5b8cff", tekst: "#f2f4ff", przygaszony: "#aab3e6" },
    hashtagi: "#matura #matura2027 #matematyka #matma #nauka #szkola #liceum #korepetycje #maturazmatematyki",
  },
  polski: {
    nazwa: "Polski na maturę",
    handle: "@matura.polski",
    seria: "POLSKI",
    emoji: "📚",
    kolory: { tlo: "#1a0914", tlo2: "#5a1236", akcent: "#ffc857", akcent2: "#ff5a6e", tekst: "#fff5ee", przygaszony: "#e8b9c6" },
    hashtagi: "#matura #matura2027 #jezykpolski #polski #lektury #epokiliterackie #nauka #liceum #maturazpolskiego",
  },
  angielski: {
    nazwa: "Angielski na maturę",
    handle: "@angielski.matura",
    seria: "ENGLISH",
    emoji: "🇬🇧",
    kolory: { tlo: "#031c1a", tlo2: "#0a5249", akcent: "#3cf0b0", akcent2: "#62c6ff", tekst: "#effffa", przygaszony: "#9fd9cb" },
    hashtagi: "#matura #matura2027 #angielski #english #learnenglish #gramatyka #nauka #liceum #maturazangielskiego",
  },
};

// Godziny publikacji (czas polski) – co 2 godziny od 8 do 20.
export const GODZINY = [8, 10, 12, 14, 16, 18, 20];

// Rolki (Reels) z lektorem – o podanych godzinach (czas PL), 3 dobre krótkie rolki dziennie (lepsze niż dużo słabych).
export const ROLKI = { polski: [11, 15, 19] };
