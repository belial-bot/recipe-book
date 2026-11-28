/* ==========================================================================
   REZEPT-VORLAGE

   Neues Rezept anlegen:
     1. Diese Datei kopieren und umbenennen, z. B. "miso-aubergine.js"
     2. Inhalte eintragen. `slug` muss exakt dem Dateinamen entsprechen.
     3. "miso-aubergine" in /recipes/list.js eintragen.

   Nur `title` ist Pflicht. Alles andere kann gelöscht werden — leere
   Abschnitte verschwinden automatisch von der Seite.
   ========================================================================== */

recipe({
  // Steht in der Adresszeile. Muss zum Dateinamen passen: klein, mit Bindestrichen.
  slug: "pommes-airfryer",

  title: "Pommes im Airfryer",

  // Ein Satz. Erscheint unter dem Titel und auf der Übersichtskarte.
  subtitle: "Frisch und gesund.",

  // Sollte exakt einer Kategorie aus config.js entsprechen. Steht sie dort
  // nicht, wird sie trotzdem als zusätzlicher Filter angezeigt.
  category: "Beilagen",

  // Frei wählbar. Wird mitdurchsucht, aber nicht auf der Seite angezeigt.
  tags: ["Airfryer", "Herzhaft", "Kartoffeln"],

  // Bilder in /assets/images/ ablegen. Alle laufen als Karussell im Kopf
  // der Rezeptseite. Das erste ist das Titelbild — es steht auf der
  // Übersichtskarte. Liste leer lassen -> ein Platzhalter wird gezeichnet.
  images: [
    "assets/images/pommes-airfryer-1.jpg",
  ],

  // Bezugsgröße. Alle Mengen skalieren von dieser Zahl aus.
  servings: 2,
  servingsUnit: "Portionen", // z. B. "Portionen", "Stücke", "Gläser"
  servingsUnitOne: "Portion",   // für "1 Portion"

  // Minuten. Einzelne Felder dürfen fehlen.
  times: { prep: 30, cook: 25, rest: 0 },

  difficulty: "Einfach", // Einfach | Mittel | Anspruchsvoll — frei wählbar

  // Ein, zwei Sätze: Herkunft, warum du es kochst, worauf zu achten ist.
  intro:
    "Hier etwas Nützliches schreiben: woher das Rezept kommt, warum du es " +
    "machst, wo die Fallstricke liegen.",

  // OPTIONAL. Ganzer Block löschbar — dann erscheint kein Nährwert-Abschnitt.
  // Werte pro Portion; die Seite rechnet sie auf die eingestellte
  // Portionszahl hoch. Einzelne Zeilen weglassen ist ebenfalls in Ordnung.
  // nutrition: {
    // kcal: 320,
    // protein: 8,
    // carbs: 34,
    // fat: 16,
  // },

  // Zwei Schreibweisen:
  //   { qty: 200, unit: "g", name: "Mehl", note: "gesiebt" }  <- skaliert mit
  //   "Salz nach Geschmack"                                    <- skaliert nie
  // { heading: "Für die Glasur" } beginnt eine Zwischenüberschrift.
  ingredients: [
    { qty: 800, unit: "g", name: "Kartoffeln", note: "(vorwiegend) festkochend" },
    { qty: 1, unit: "EL", name: "Öl" },
    { qty: 2, unit: "TL", name: "Paprika edelsüß" },
    { qty: 2, unit: "EL", name: "Mirin" },
    { qty: 1, unit: "TL", name: "Salz" },
  ],

  // Ebenfalls zwei Schreibweisen:
  //   { title: "Kurze Überschrift", body: "Die Anweisung." }
  //   "Nur die Anweisung."
  steps: [
    {
      title: "Vorbereitung",
      body: "Kartoffeln waschen und schälen. In circa 1 cm hohe und 1 cm breite Stfite (Pommes) schneiden.",
    },
    {
      title: "Abwaschen",
      body: "Pommes für 15 Minuten in kaltes Wasser legen. Das Wasser nimmt die Stärke auf und die Kartoffeln garennspäter besser.",
    },
    {
      title: "Trocknen",
      body: "Pommes in ein Sieb schütten, nochmal abspühlen, und anschließend mit einem Küchentuch abtrocknen.",
    },
    {
      title: "Präparieren",
      body: "Kartoffeln in eine Schüssel und mit Öl und edelsüßem Paprikapulver mixen. Gerne größzügig mit der Paprika sein.",
    },
    {
      title: "Airfryer",
      body: "Kartoffeln in den Korb. Einmal mit Salz bestreuen. Für 180 °C für ca. 25 Minuten, regelmäßig schütteln.",
    },
  ],

  notes: [
    "Salz kann auch erst ganz zum Schluss hinzufügt werden, damit die Kartoffeln vor dem Garen nicht matschig werden.",
  ],

  // Woher das Rezept stammt. Text, optional mit Link.
  source: "",
  sourceUrl: "",
});
