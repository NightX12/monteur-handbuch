/* ==========================================================================
   Gerätedaten (Beispieldaten, Stand: Dezember 2026)
   --------------------------------------------------------------------------
   - Jeder Kennwert stammt aus der angegebenen Quelle (Schlüssel "q" -> quellen).
   - Fehlt ein Wert in den Quellen, steht "k. A." (keine Angabe). Nichts geschätzt.
   - Aufbau der Gruppierung:
       Oberkategorie (kategorien[].id)  ->  Merkmale (kategorien[].merkmale)
       Jedes Gerät trägt unter "merkmale" seine Werte je Merkmal
       (String, Array bei mehreren Varianten, oder null = nicht angegeben).
   - Datenstruktur bewusst getrennt vom Code. Später kann diese Datei durch
     einen Server-Abruf (JSON-API mit Lizenzprüfung) ersetzt werden.
   ========================================================================== */
(function () {
  "use strict";

  function r(g, l, w, q) { return { g: g, l: l, w: w, q: q }; }
  function k(label, wert) { return { l: label, w: wert }; }
  function doc(titel, url, typ) { return { titel: titel, url: url, typ: typ }; }
  function src(titel, url) { return { titel: titel, url: url }; }

  var KA = "k. A.";

  /* ---- wiederverwendete Quellen ---- */
  var S_SWT = src("Stiftung Warentest: Wärmepumpen im Test (11/2026, 10/2025, 8/2024)", "https://www.test.de/Waermepumpen-im-Test-Waerme-aus-dem-Garten-6046080-0/");
  var S_HWR = src("Handwerksratgeber: Wärmepumpe Test & Vergleich 2026 (Auswertung von Testergebnissen und Herstellerangaben, Stand 13.11.2026)", "https://handwerksratgeber.de/waermepumpe-test-vergleich/");

  /* ======================================================================
     KATEGORIEN UND MERKMALE (Gruppierung: Oberkategorie -> Unterkategorien)
     ====================================================================== */
  var KATEGORIEN = [
    {
      id: "wp", name: "Wärmepumpe", anleitung: "wp-luft-wasser",
      merkmale: [
        { id: "quelle", name: "Wärmequelle", werte: [
          { id: "luft-wasser", name: "Luft-Wasser", info: "Entzieht der Außenluft Wärme und gibt sie an das Heizwasser ab. Am häufigsten im Einfamilienhaus." },
          { id: "sole-wasser", name: "Sole-Wasser", info: "Nutzt Erdwärme über Erdsonden oder Flächenkollektoren." },
          { id: "wasser-wasser", name: "Wasser-Wasser", info: "Nutzt Grundwasser über Förder- und Schluckbrunnen." }
        ] },
        { id: "bauart", name: "Bauart", werte: [
          { id: "monoblock", name: "Monoblock", info: "Der gesamte Kältekreis sitzt im Außengerät. Ins Haus führen nur Wasserleitungen." },
          { id: "split", name: "Split", info: "Kältemittel zirkuliert zwischen Außen- und Innengerät. Arbeiten am Kältekreis erfordern Sachkunde nach F-Gase-Vorschriften." }
        ] },
        { id: "kaeltemittel", name: "Kältemittel", werte: [
          { id: "r290", name: "R290 (Propan)", info: "Natürliches Kältemittel, brennbar (Sicherheitsgruppe A3). Schutzbereiche laut Hersteller beachten." },
          { id: "r32", name: "R32", info: "Fluoriertes Kältemittel, schwer entflammbar (A2L)." },
          { id: "andere", name: "Andere" }
        ] }
      ]
    },
    {
      id: "gas", name: "Gastherme", anleitung: "gas-brennwert",
      merkmale: [
        { id: "technik", name: "Technik", werte: [
          { id: "brennwert", name: "Brennwert", info: "Nutzt zusätzlich die Kondensationswärme im Abgas. Braucht Kondensatableitung und feuchteunempfindliche Abgasanlage." },
          { id: "heizwert", name: "Heizwert (Niedertemperatur)", info: "Ältere Technik ohne Nutzung der Kondensationswärme. Im Neubau und beim Austausch heute kaum noch zulässig bzw. üblich." }
        ] },
        { id: "funktion", name: "Warmwasser", werte: [
          { id: "heizung", name: "Nur Heizung", info: "Reines Heizgerät. Warmwasser über einen externen Speicher." },
          { id: "kombi", name: "Kombitherme", info: "Erwärmt Trinkwasser im Durchlaufprinzip direkt im Gerät." },
          { id: "speicher", name: "Mit integriertem Speicher", info: "Kombigerät mit eingebautem Schichtladespeicher." }
        ] },
        { id: "regelung", name: "Leistungsregelung", werte: [
          { id: "modulierend", name: "Modulierend", info: "Passt die Leistung stufenlos dem Bedarf an. Modulationsbereich (z. B. 1:8) bestimmt, wie weit herunter geregelt werden kann." },
          { id: "stufig", name: "Ein-/zweistufig", info: "Feste Leistungsstufen, mehr Taktung bei geringem Bedarf." }
        ] },
        { id: "aufstellung", name: "Aufstellung", werte: [
          { id: "wand", name: "Wandhängend" },
          { id: "boden", name: "Bodenstehend" }
        ] }
      ]
    },
    {
      id: "oel", name: "Ölbrenner / Ölheizung", anleitung: "oel-brennwert",
      merkmale: [
        { id: "leistung", name: "Leistungsregelung", werte: [
          { id: "einstufig", name: "Einstufig", info: "Kennt nur „Ein“ (100 % Leistung) oder „Aus“. Dadurch häufiges Takten, mehr Verschleiß und Verbrauch." },
          { id: "zweistufig", name: "Zweistufig", info: "Arbeitet auf zwei Leistungsstufen (z. B. Teillast in der Übergangszeit, Volllast im tiefen Winter). Weniger Startvorgänge." },
          { id: "modulierend", name: "Modulierend", info: "Passt die Heizleistung stufenlos und automatisch dem Wärmebedarf an (z. B. 30 bis 100 %). Gleichmäßiger Lauf, spart Brennstoff, schont das Material." }
        ] },
        { id: "verbrennung", name: "Verbrennungstechnik", werte: [
          { id: "gelb", name: "Gelbbrenner", info: "Ältere Standardtechnik mit heller, gelber Flamme. Höhere Verbrennungstemperaturen, mehr Stickoxide (NOx) und Ruß." },
          { id: "blau", name: "Blaubrenner (Low-NOx)", info: "Heiße Abgase werden teilweise in die Flamme zurückgeführt. Das Öl vergast vollständig vor der Verbrennung, die Flamme leuchtet blau. Nahezu rußfrei, effizient, schadstoffarm." }
        ] },
        { id: "zerstaeubung", name: "Zerstäubung", werte: [
          { id: "druck", name: "Druckzerstäuber", info: "Öl wird mit hohem Druck (ca. 10 bis 20 bar) durch eine feine Düse gepresst und fein vernebelt. Standard in Ein- und Mehrfamilienhäusern." },
          { id: "verdampfung", name: "Verdampfungsbrenner", info: "Öl tropft auf eine heiße Fläche, verdampft und mischt sich mit Luft. Heute fast nur noch in älteren Einzelöfen oder Standheizungen." },
          { id: "rotation", name: "Rotationszerstäuber", info: "Öl wird auf einen schnell rotierenden Becher geleitet und durch Fliehkraft fein abgeschleudert. Fast ausschließlich in großen Industrieanlagen." }
        ] }
      ]
    },
    {
      id: "pellet", name: "Pelletanlage", anleitung: "pellet",
      merkmale: [
        { id: "bauart", name: "Bauart", werte: [
          { id: "kessel", name: "Pelletkessel", info: "Zentralheizung im Heizraum, meist mit Pelletlager und automatischer Zufuhr." },
          { id: "ofen", name: "Pelletofen (wasserführend)", info: "Ofen im Wohnraum, der einen Teil der Wärme ans Heizwasser abgibt." }
        ] },
        { id: "technik", name: "Technik", werte: [
          { id: "brennwert", name: "Brennwert", info: "Nutzt die Kondensationswärme im Abgas. Braucht Kondensatableitung und feuchteunempfindlichen Schornstein." },
          { id: "heizwert", name: "Ohne Brennwert" }
        ] },
        { id: "zufuhr", name: "Pelletzufuhr", werte: [
          { id: "saug", name: "Saugsystem", info: "Pellets werden per Saugturbine aus dem Lager in den Zwischenbehälter gefördert. Lager kann weiter entfernt sein." },
          { id: "schnecke", name: "Förderschnecke", info: "Direkte mechanische Förderung, Lager muss direkt angrenzen." },
          { id: "hand", name: "Handbefüllung (Sackware)", info: "Vorratsbehälter wird von Hand mit Pellets aus Säcken befüllt." }
        ] }
      ]
    }
  ];

  /* Hersteller laut Vorgabe. "geraete: false" = noch kein Gerät eingetragen. */
  var HERSTELLER = [
    { name: "Viessmann" }, { name: "Vaillant" }, { name: "Buderus" }, { name: "Bosch" },
    { name: "De Dietrich", hinweis: "Noch kein Gerät: keine aktuellen deutschen Herstellerdatenblätter gefunden." },
    { name: "Rapido", hinweis: "Noch kein Gerät: keine aktuellen Herstellerdatenblätter gefunden." },
    { name: "ETA" }, { name: "ÖkoFEN" }, { name: "iDM" }, { name: "Samsung" }, { name: "Mitsubishi Electric" }
  ];

  var DEVICES = [

    /* ============================ WÄRMEPUMPEN ============================ */
    {
      id: "viessmann-vitocal-250-a-251-a10",
      kategorie: "wp", merkmale: { quelle: "luft-wasser", bauart: "monoblock", kaeltemittel: "r290" },
      hersteller: "Viessmann", modell: "Vitocal 250-A (251.A10)",
      untertitel: "Luft-Wasser-Monoblock, R290, Testsieger 10/2025",
      typ: "Luft-Wasser-Wärmepumpe, Monoblock",
      stichworte: ["wärmepumpe", "luft-wasser", "monoblock", "r290", "propan", "testsieger", "stiftung warentest", "vitocal", "250-a", "251.a10", "viessmann"],
      kennzahlen: [k("Test (Stiftung Warentest)", "gut (2,0), 10/2025"), k("Heizleistung (Test)", "10 kW"), k("SCOP 35 / 55 °C", "5,01–5,22 / 3,87–4,15"), k("Schallleistung", "49 dB(A)")],
      specs: [
        r("Test", "Stiftung Warentest 10/2025", "gut (2,0) (Mitteilung von Viessmann vom 25.09.2025); Testsieger 2025", "hwr"),
        r("Test", "Listenpreis ohne Einbau (brutto, Stand 07/2025)", "20.354 €", "hwr"),
        r("Test", "Heizleistung laut Energielabel", "10 kW", "hwr"),
        r("Effizienz", "SCOP bei 35 °C (Größe 10, Spanne 230 V / 400 V)", "5,01 bis 5,22", "hwr"),
        r("Effizienz", "SCOP bei 55 °C (Größe 10, Spanne 230 V / 400 V)", "3,87 bis 4,15", "hwr"),
        r("Schall", "Schallleistung (Herstellerangabe)", "49 dB(A)", "hwr"),
        r("Einsatzgrenzen", "Max. Vorlauftemperatur", "70 °C", "hwr"),
        r("Kältekreis", "Kältemittel", "R290 (Propan)", "hwr"),
        r("Allgemein", "Abmessungen, Gewicht", KA, "hwr")
      ],
      hinweise: [
        "Die Vitocal 250-A war auch im Test 10/2023 mit Note 2,1 vorn. Die Ergebnisse der Jahrgänge sind laut Stiftung Warentest wegen geänderter Prüfprogramme nicht direkt vergleichbar.",
        "Viessmann stellt für die 25x-A-Serie eigene Montage- und Inbetriebnahmehinweise bereit."
      ],
      dokumente: [
        doc("Produktseite Vitocal 250-A", "https://www.viessmann.de/de/produkte/waermepumpe/vitocal-250-a.html", "Produktseite"),
        doc("Datenblatt Vitocal 250-A (PDF)", "https://www.viessmann.de/content/dam/public-brands/master/products/heat-pump/vitocal-250-a/db-6246346-vitocal-250-a.pdf/_jcr_content/renditions/original./db-6246346-vitocal-250-a.pdf", "Datenblatt"),
        doc("Montage- und Inbetriebnahmehinweise Vitocal 25x-A / 15x-A", "https://live.viessmann-climatesolutions.com/de/akademie-service/montage-vitocal-25x-a-15x-a.html", "Installationsanleitung")
      ],
      quellen: { hwr: S_HWR, swt: S_SWT },
      auswahl: "Testsieger 10/2025 und 10/2023, Platz 3 im Gesamtvergleich 11/2026 (gut 2,0)."
    },

    {
      id: "vaillant-arotherm-plus-vwl-105-8-1",
      kategorie: "wp", merkmale: { quelle: "luft-wasser", bauart: "monoblock", kaeltemittel: "r290" },
      hersteller: "Vaillant", modell: "aroTHERM plus VWL 105/8.1",
      untertitel: "Luft-Wasser-Monoblock, R290, Test 10/2025",
      typ: "Luft-Wasser-Wärmepumpe, Monoblock",
      stichworte: ["wärmepumpe", "luft-wasser", "monoblock", "r290", "propan", "stiftung warentest", "arotherm", "aroTHERM plus", "vwl", "105/8.1", "vaillant"],
      kennzahlen: [k("Test (Stiftung Warentest)", "gut (2,3), 10/2025"), k("Heizleistung (Test)", "11 kW"), k("SCOP 35 / 55 °C", "5,13 / 3,86"), k("Schallleistung", "49,9 dB(A)")],
      specs: [
        r("Test", "Stiftung Warentest 10/2025", "gut (2,3) (laut co2online)", "hwr"),
        r("Test", "Listenpreis ohne Einbau (brutto, Stand 07/2025)", "19.729 €", "hwr"),
        r("Test", "Heizleistung laut Energielabel", "11 kW", "hwr"),
        r("Effizienz", "SCOP bei 35 °C (Hersteller)", "5,13", "hwr"),
        r("Effizienz", "SCOP bei 55 °C (Hersteller)", "3,86", "hwr"),
        r("Schall", "Schallleistung (Hersteller)", "49,9 dB(A)", "hwr"),
        r("Einsatzgrenzen", "Max. Vorlauftemperatur", "75 °C", "hwr"),
        r("Kältekreis", "Kältemittel", "R290 (Propan)", "hwr"),
        r("Allgemein", "Maße, Gewicht", KA, "hwr")
      ],
      hinweise: [
        "Dieselbe Baureihe (aroTHERM plus) erhielt im Test 10/2023 die Note gut (2,5). Die Jahrgänge sind laut Stiftung Warentest nicht direkt vergleichbar."
      ],
      dokumente: [
        doc("Produktseite aroTHERM plus VWL 8.1", "https://www.vaillant.de/produkte/arotherm-plus-8-1/", "Produktseite"),
        doc("Dokument zur Luft-Wasser-Wärmepumpe aroTHERM plus (PDF)", "https://www.vaillant.de/api/download/document/de/1429692.pdf", "Datenblatt / Anleitung")
      ],
      quellen: { hwr: S_HWR, swt: S_SWT },
      auswahl: "Gesamtnote gut (2,3) im Wärmepumpentest der Stiftung Warentest 10/2025."
    },

    {
      id: "buderus-logatherm-wlw186i-10-ar",
      kategorie: "wp", merkmale: { quelle: "luft-wasser", bauart: null, kaeltemittel: "r290" },
      hersteller: "Buderus", modell: "Logatherm WLW186i-10 AR (E)",
      untertitel: "Luft-Wasser-Wärmepumpe, R290, Testsieger 8/2024",
      typ: "Luft-Wasser-Wärmepumpe",
      stichworte: ["wärmepumpe", "luft-wasser", "r290", "propan", "testsieger", "stiftung warentest", "logatherm", "wlw186i", "buderus"],
      kennzahlen: [k("Test (Stiftung Warentest)", "gut (2,3), 8/2024"), k("SCOP 35 / 55 °C", "4,77 / 3,64"), k("Schallleistung", "42 dB(A)"), k("Max. Vorlauf", "75 °C")],
      specs: [
        r("Test", "Stiftung Warentest 8/2024 (Modell WLW 186i-10 AR E)", "gut (2,3), Testsieger 2024 (notengleich mit Weishaupt Aeroblock WAB 11)", "hwr"),
        r("Test", "Hinweis", "Ergebnisse von 2024 sind wegen geändertem Prüfprogramm nicht direkt mit 2025/2026 vergleichbar", "swt"),
        r("Effizienz", "SCOP bei 35 °C (Hersteller)", "4,77", "hwr"),
        r("Effizienz", "SCOP bei 55 °C (Hersteller)", "3,64", "hwr"),
        r("Schall", "Schallleistung (Hersteller)", "42 dB(A)", "hwr"),
        r("Einsatzgrenzen", "Max. Vorlauftemperatur", "75 °C", "hwr"),
        r("Kältekreis", "Kältemittel", "R290 (Propan)", "bud"),
        r("Allgemein", "Bauart (Monoblock/Split)", KA, "bud"),
        r("Allgemein", "Listenpreis, Heizleistung laut Label, Maße, Gewicht", KA, "hwr")
      ],
      hinweise: [
        "Die Tabelle nennt die Baureihe WLW186i-10 AR; das 2024 geprüfte Gerät trägt die Bezeichnung WLW 186i-10 AR E."
      ],
      dokumente: [
        doc("Produktseite Logatherm WLW186i AR", "https://www.buderus.de/de/produkte/logatherm-wlw186i-ar--73994", "Produktseite"),
        doc("Produktinformation WLW186i AR (PDF)", "https://www.buderus.de/resource/blob/79360/193d86d44e07dd4f358dd6d9abc046c4/produktinformation-wlw186i-ar-data.pdf", "Datenblatt")
      ],
      quellen: {
        hwr: S_HWR,
        swt: S_SWT,
        bud: src("Buderus: Logatherm WLW186i AR", "https://www.buderus.de/de/produkte/logatherm-wlw186i-ar--73994")
      },
      auswahl: "Testsieger Wärmepumpentest der Stiftung Warentest 8/2024 (gut 2,3)."
    },

    {
      id: "bosch-compress-cs8800iaw-11",
      kategorie: "wp", merkmale: { quelle: "luft-wasser", bauart: "monoblock", kaeltemittel: "r290" },
      hersteller: "Bosch", modell: "Compress CS8800iAW 11",
      untertitel: "Luft-Wasser-Monoblock, R290, Test 11/2026",
      typ: "Luft-Wasser-Wärmepumpe, Monoblock",
      stichworte: ["wärmepumpe", "luft-wasser", "monoblock", "r290", "propan", "stiftung warentest", "compress", "8800i", "cs8800iaw", "bosch", "altbau"],
      kennzahlen: [k("Test (Stiftung Warentest)", "gut (2,0)"), k("Heizleistung (Test)", "11 kW"), k("SCOP 35 / 55 °C", "k. A."), k("Listenpreis", "18.740 €")],
      specs: [
        r("Test", "Stiftung Warentest 11/2026", "gut (2,0) (Angabe eines Bosch-Fachbetriebs vom 29.10.2026)", "hwr"),
        r("Test", "Listenpreis ohne Einbau (brutto, Stand 08/2026)", "18.740 €", "hwr"),
        r("Test", "Heizleistung laut Energielabel", "11 kW", "hwr"),
        r("Test", "Gemessene Arbeitszahl (Heizkörper, 55 °C, mittleres Klima)", "3,55 (laut Angabe eines Bosch-Fachbetriebs)", "hwr"),
        r("Effizienz", "SCOP bei 35 °C / 55 °C", KA, "hwr"),
        r("Einsatzgrenzen", "Max. Vorlauftemperatur", "bis 75 °C (laut Herstellerseite)", "bosch"),
        r("Kältekreis", "Kältemittel", "R290 (Propan)", "bosch"),
        r("Baureihe", "Verfügbare Größen", "11, 13 und 15 kW", "bosch"),
        r("Allgemein", "Einsatz", "Auch für den Austausch von Gas-/Ölheizungen bei Beibehaltung vorhandener Heizkörper", "bosch"),
        r("Allgemein", "Schallleistung, Abmessungen, Gewicht", KA, "bosch")
      ],
      hinweise: [
        "Die in Vergleichstabellen genannten SCOP-Werte der Bosch Compress 5800i AW gelten NICHT für die 8800i und werden hier bewusst nicht übernommen.",
        "Technische Daten der Größe 11 kW stehen im Herstellerdatenblatt/Broschüre; dort Schall, Maße und Gewicht entnehmen."
      ],
      dokumente: [
        doc("Produktseite Compress 8800i AW", "https://www.bosch-homecomfort.com/de/de/ocs/wohngebaeude/compress-8800i-aw-21901211-p/", "Produktseite"),
        doc("Broschüre Compress 8800i AW (PDF)", "https://www.bosch-homecomfort.com/ocsmedia/optimized/full/o638737v272_Broschuere_Compress_8800i_AW_V7_screen.pdf", "Broschüre")
      ],
      quellen: {
        hwr: S_HWR,
        swt: S_SWT,
        bosch: src("Bosch Home Comfort: Compress 8800i AW", "https://www.bosch-homecomfort.com/de/de/ocs/wohngebaeude/compress-8800i-aw-21901211-p/")
      },
      auswahl: "Platz 2 im Wärmepumpentest der Stiftung Warentest 11/2026 (gut 2,0)."
    },

    {
      id: "idm-aero-alm-2-8",
      kategorie: "wp", merkmale: { quelle: "luft-wasser", bauart: "monoblock", kaeltemittel: "r290" },
      hersteller: "iDM", modell: "AERO ALM 2-8",
      untertitel: "Luft-Wasser, R290, modulierend 2–8 kW",
      typ: "Luft-Wasser-Wärmepumpe, Außengerät + Hydraulikmodul innen",
      stichworte: ["wärmepumpe", "luft-wasser", "monoblock", "r290", "propan", "aero", "alm", "2-8", "idm", "navigator", "österreich"],
      kennzahlen: [k("Heizleistung A2/W35", "3,52 kW"), k("COP A2/W35", "4,60"), k("Effizienzklasse 35 / 55 °C", "A+++ / A+++"), k("Max. Vorlauf", "70 °C")],
      specs: [
        r("Leistung (EN 14511)", "Heizleistung A2/W35 · A7/W35 · A−7/W35", "3,52 kW · 4,08 kW · 4,03 kW", "ma"),
        r("Leistung (EN 14511)", "Leistungsaufnahme A2/W35 · A7/W35 · A−7/W35", "0,77 kW · 0,75 kW · 1,19 kW", "ma"),
        r("Leistung (EN 14511)", "COP A2/W35 · A7/W35 · A−7/W35", "4,60 · 5,44 · 3,38", "ma"),
        r("Effizienz", "Klasse Raumheizungsenergieeffizienz 35 °C / 55 °C", "A+++ / A+++", "ma"),
        r("Effizienz", "SCOP", KA, "ma"),
        r("Schall", "Schallleistungspegel nominal / maximal (EN 12102)", "46 dB(A) / 55 dB(A)", "ma"),
        r("Einsatzgrenzen", "Max. Vorlauftemperatur", "70 °C", "ma"),
        r("Einsatzgrenzen", "Heizbetrieb: Außentemperatur / Vorlauftemperatur", "−20 bis +40 °C / +22 bis +70 °C", "ma"),
        r("Kältekreis", "Kältemittel / Sicherheitsgruppe", "R290 (GWP 3) / A3", "ma"),
        r("Kältekreis", "Füllmenge Kältemittel", "1,2 kg", "ma"),
        r("Kältekreis", "Verdichter", "Modulierender Scroll-Verdichter, Inverter", "ma"),
        r("Hydraulik", "Max. Betriebsdruck Heizungsseite", "3 bar", "ma"),
        r("Hydraulik", "Hydraulikmodul (innen)", "Hocheffizienz-Ladepumpe, Sicherheitsheizstab 6 kW, Vorrangventil", "ma"),
        r("Maße", "Außengerät H × B × T", "963 × 1575 × 795 mm", "ma"),
        r("Maße", "Hydraulikmodul H × B × T", "1005 × 550 × 280 mm", "ma"),
        r("Maße", "Gewicht Außengerät / Hydraulikmodul", "240 kg / 30 kg", "ma"),
        r("Aufstellung", "Aufstellort Außengerät", "Ausschließlich Außenaufstellung", "ma")
      ],
      hinweise: [
        "Das Außengerät enthält den kompletten Kältekreis mit brennbarem R290. Laut Anleitung dürfen Wartung und Service nur durch von iDM autorisierte, für brennbare Kältemittel zertifizierte Fachleute erfolgen.",
        "Abtauen nur über die Regelung. Eis nicht mechanisch entfernen (laut Montageanleitung verboten)."
      ],
      dokumente: [
        doc("Montageanleitung AERO ALM 2-8 / 4-12 / 6-15 mit technischen Daten (PDF, über Großhändler Siblik)", "https://www.siblik.com/fileadmin/mam/medias/docus/157/IDM193401bis403_ma_de_812199_AERO-ALM-2-15---2.0%20Datenbl.pdf", "Montageanleitung"),
        doc("Produktseite AERO (iDM)", "https://idm-energie.at/en/aero/", "Produktseite")
      ],
      quellen: {
        ma: src("iDM: Montageanleitung AERO ALM 2-8, 4-12, 6-15, Kap. 2 Technische Daten", "https://www.siblik.com/fileadmin/mam/medias/docus/157/IDM193401bis403_ma_de_812199_AERO-ALM-2-15---2.0%20Datenbl.pdf")
      },
      auswahl: "Kleinste Baugröße der iDM-AERO-Reihe mit R290, für Neubau und gut gedämmte Häuser."
    },

    {
      id: "samsung-ehs-mono-r290-8kw",
      kategorie: "wp", merkmale: { quelle: "luft-wasser", bauart: "monoblock", kaeltemittel: "r290" },
      hersteller: "Samsung", modell: "EHS Mono R290 8 kW (AE080CXYDEK / AE080CXYDGK)",
      untertitel: "Luft-Wasser-Monoblock, R290, Vorlauf bis 75 °C",
      typ: "Luft-Wasser-Wärmepumpe, Monoblock",
      stichworte: ["wärmepumpe", "luft-wasser", "monoblock", "r290", "propan", "ehs", "mono", "ae080cxydek", "ae080cxydgk", "climatehub", "samsung"],
      kennzahlen: [k("Heizleistung A7/W35", "8,0 kW"), k("Vorlauf", "15–75 °C"), k("Schalldruck", "45 dB(A) / 35 dB(A) leise"), k("Einsatz", "−25 bis 35 °C")],
      specs: [
        r("Leistung", "Heizleistung A7/W35", "8,0 kW", "pi"),
        r("Effizienz", "SCOP / Effizienzklasse 35 °C und 55 °C", KA, "pi"),
        r("Einsatzgrenzen", "Vorlauftemperatur", "15 bis 75 °C", "pi"),
        r("Einsatzgrenzen", "Außentemperatur Heizbetrieb", "−25 bis 35 °C", "pi"),
        r("Schall", "Schalldruckpegel normal / leiser Modus", "45 dB(A) / 35 dB(A)", "pi"),
        r("Schall", "Schallleistungspegel", KA, "pi"),
        r("Elektrik", "Spannungsversorgung AE080CXYDEK", "1~, 220–240 V, 50 Hz", "pi"),
        r("Elektrik", "Spannungsversorgung AE080CXYDGK", "3~, 380–415 V, 50 Hz", "pi"),
        r("Kältekreis", "Kältemittel", "R290 (GWP 3)", "pi"),
        r("Kältekreis", "Füllmenge", KA, "pi"),
        r("Hydraulik", "Wasseranschlüsse Vorlauf/Rücklauf", "BSPP Außengewinde 1\" / 1\"", "pi"),
        r("Maße", "Außengerät B × H × T", "998 × 850 × 500 mm", "pi"),
        r("Maße", "Gewicht", KA, "pi"),
        r("Allgemein", "Systempartner", "ClimateHub (200/260 l) oder Mono-Control-Kit für Fremdspeicher; PV- und SG-Ready", "pi")
      ],
      hinweise: [
        "Das Produktblatt (2023) nennt keine SCOP-Werte und kein Gewicht. Diese Werte aus dem aktuellen Samsung-Datenblatt bzw. der EPREL-Datenbank entnehmen."
      ],
      dokumente: [
        doc("Produktinformation EHS Mono R290 8 kW (PDF, EN)", "https://samsung-climatesolutions.com/content/dam/dtnl-aem-samsung-seace/gb/en-gb/pi-sheets/ehs/Mono%20R290%208kW.pdf", "Produktblatt"),
        doc("Produktseite EHS Mono R290 (Samsung Österreich)", "https://www.samsung.com/at/business/climate/ehs-mono-r290", "Produktseite")
      ],
      quellen: {
        pi: src("Samsung Climate Solutions: Product Information EHS Mono R290 8kW (© 2023)", "https://samsung-climatesolutions.com/content/dam/dtnl-aem-samsung-seace/gb/en-gb/pi-sheets/ehs/Mono%20R290%208kW.pdf")
      },
      auswahl: "Monoblock mit R290 eines großen Klimageräte-Herstellers, hohe Vorlauftemperatur für den Bestand."
    },

    {
      id: "mitsubishi-ecodan-puz-wz50vaa",
      kategorie: "wp", merkmale: { quelle: "luft-wasser", bauart: "monoblock", kaeltemittel: "r290" },
      hersteller: "Mitsubishi Electric", modell: "Ecodan PUZ-WZ50VAA + Hydromodul ERPX-YM9E (Set 13.1)",
      untertitel: "Luft-Wasser-Monoblock, R290, 5 kW",
      typ: "Luft-Wasser-Wärmepumpe, Monoblock, Inverter",
      stichworte: ["wärmepumpe", "luft-wasser", "monoblock", "r290", "propan", "ecodan", "puz-wz", "puz-wz50vaa", "erpx-ym9e", "mitsubishi", "mitsubishi electric"],
      kennzahlen: [k("Heizleistung A2/W35", "5,0 kW"), k("SCOP 35 / 55 °C", "4,62 / 3,53"), k("Effizienzklasse 35 / 55 °C", "A+++ / A++"), k("Max. Vorlauf", "75 °C")],
      specs: [
        r("Leistung", "Wärmeleistung A2/W35 · A−15/W35", "5,0 kW · 4,2 kW", "pi"),
        r("Leistung", "Leistungsbereich min./max. (A2/W35)", "1,6 bis 5,8 kW", "pi"),
        r("Effizienz", "SCOP / ηs bei 35 °C", "4,62 / 182 % (A+++)", "pi"),
        r("Effizienz", "SCOP / ηs bei 55 °C", "3,53 / 138 % (A++)", "pi"),
        r("Einsatzgrenzen", "Max. Vorlauftemperatur", "75 °C (bei Außentemperaturen bis −15 °C)", "pi"),
        r("Einsatzgrenzen", "Einsatzbereich Heizbetrieb (Außentemperatur)", "−25 bis +24 °C", "pi"),
        r("Einsatzgrenzen", "Max. Trinkwarmwasser-Temperatur (mit Speichermodul)", "70 °C", "pi"),
        r("Kältekreis", "Kältemittel / Füllmenge", "R290 / 0,6 kg", "pi"),
        r("Schall", "Schallleistungspegel (EN 12102) / Schalldruck 1 m", "56 dB(A) / 42 dB(A)", "pi"),
        r("Maße", "Außengerät B / T / H", "1050 / 500 / 1020 mm", "pi"),
        r("Maße", "Gewicht Außengerät", "89,0 kg", "pi"),
        r("Maße", "Hydromodul ERPX-YM9E B / T / H, Gewicht", "530 / 360 / 800 mm, 33 kg", "pi"),
        r("Elektrik", "Außengerät Spannungsversorgung", "1~, 230 V, 50 Hz", "pi"),
        r("Elektrik", "Außengerät Absicherung / max. Leistungsaufnahme", "16 A / 2,91 kW", "pi"),
        r("Elektrik", "E-Heizstab im Hydromodul", "3 / 6 / 9 kW, 3~ 400 V, Absicherung 16 A", "pi"),
        r("Preis", "Listenpreis Set 13.1 (brutto, gültig ab 01.04.2025)", "8.913 €", "pi")
      ],
      hinweise: [
        "Laut Herstellerbroschüre beträgt die R290-Füllmenge der Baureihe weniger als 1 kg.",
        "Die Broschüre nennt für R290 einen GWP von 0,02. In anderen Herstellerunterlagen (z. B. Samsung, iDM) steht für R290 ein GWP von 3. Für Dokumentation den im jeweiligen Datenblatt genannten Wert verwenden."
      ],
      dokumente: [
        doc("Produktinformation Monoblock-Wärmepumpen mit R290 (PDF, Juli 2025)", "https://www.mitsubishi-les.com/de-de/dam-upload/produktinformation-monoblock-waermepumpen-mit-r290.pdf?rev=342474", "Produktinformation"),
        doc("Produktdatenblatt PUZ-WZ80VAA + ERPX-YM9E (PDF)", "https://mitsubishi-les.com/assets/documents/76180/1/ps-ecodan-puz-wz80vaa-erpx-ym9e-de.pdf", "Datenblatt")
      ],
      quellen: {
        pi: src("Mitsubishi Electric: Produktinformation Monoblock-Wärmepumpen mit R290, Art.-Nr. DE-00429, Version Juli 2025", "https://www.mitsubishi-les.com/de-de/dam-upload/produktinformation-monoblock-waermepumpen-mit-r290.pdf?rev=342474")
      },
      auswahl: "Kleinste Größe der neuen Ecodan-R290-Monoblock-Reihe (5 bis 12 kW), vollständige Herstellerdaten verfügbar."
    },

    /* ============================ GASTHERMEN ============================ */
    {
      id: "viessmann-vitodens-200-w-b2hf-25",
      kategorie: "gas", merkmale: { technik: "brennwert", funktion: "heizung", regelung: "modulierend", aufstellung: "wand" },
      hersteller: "Viessmann", modell: "Vitodens 200-W B2HF (25 kW)",
      untertitel: "Gas-Brennwert-Wandgerät, Modulation bis 1:13",
      typ: "Gas-Brennwert-Wandgerät (Heizgerät)",
      stichworte: ["gastherme", "gas", "brennwert", "wandgerät", "vitodens", "200-w", "b2hf", "b2kf", "matrix", "lambda pro", "viessmann", "erdgas", "flüssiggas"],
      kennzahlen: [k("Nenn-Wärmeleistung 50/30", "2,5–25,0 kW"), k("Modulation", "bis 1:13 (32 kW)"), k("Norm-Nutzungsgrad", "bis 98 % (Hs)"), k("Effizienzklasse", "A")],
      specs: [
        r("Leistung", "Nenn-Wärmeleistung TV/TR 50/30 °C (Erdgas)", "2,5 bis 25,0 kW", "db"),
        r("Leistung", "Nenn-Wärmeleistung TV/TR 80/60 °C (Erdgas)", "2,2 bis 23,0 kW", "db"),
        r("Leistung", "Baureihe B2HF", "2,5 bis 32,0 kW (Größen 11, 19, 25, 32 kW)", "db"),
        r("Leistung", "Modulationsbereich", "bis 1:13 (bei 32 kW)", "db"),
        r("Brenner", "Brennerart", "Modulierender MatriX-Plus Gasbrenner mit Verbrennungsregelung Lambda Pro Plus", "db"),
        r("Brenner", "Gasarten", "Erdgas E/LL ohne Umstellung, Flüssiggas (Umstellung an der Regelung); Erdgas mit bis zu 20 Vol.-% Wasserstoff", "db"),
        r("Effizienz", "Norm-Nutzungsgrad TV/TR 40/30 °C", "bis 98 % (Hs)", "db"),
        r("Effizienz", "Energieeffizienzklasse", "A", "db"),
        r("Effizienz", "Jahreszeitbedingte Raumheizungs-Energieeffizienz ηs (Baureihe)", "bis 94 %", "db"),
        r("Betrieb", "Max. Vorlauftemperatur", "82 °C", "db"),
        r("Betrieb", "Zul. Betriebsdruck", "3 bar (0,3 MPa)", "db"),
        r("Betrieb", "Eingebautes Membran-Druckausdehnungsgefäß", "10 l", "db"),
        r("Anschlüsse", "Abgas- / Zuluftanschluss", "Ø 60 / 100 mm", "db"),
        r("Anschlüsse", "Gasanschluss", "R ¾", "db"),
        r("Maße", "Länge (Tiefe) × Breite × Höhe", "360 × 450 × 700 mm", "db"),
        r("Maße", "Gewicht", KA, "db"),
        r("Allgemein", "Varianten", "B2HF = Gas-Brennwert-Heizgerät, B2KF = Gas-Brennwert-Kombigerät (Durchlauferhitzer)", "db")
      ],
      hinweise: [
        "Werte gelten für die Leistungsgröße 25 kW, Datenblatt 6152487 DE 4/2021. Vor der Montage den aktuellen Stand des Datenblatts prüfen.",
        "Montagehilfe bzw. Anschluss-Set muss mitbestellt werden (Aufputz, Unterputz oder Vorwand)."
      ],
      dokumente: [
        doc("Datenblatt Vitodens 200-W Typ B2HF, B2KF (6152487 DE 4/2021, PDF über Händler)", "https://documents.unidomo.de/de/Datenblatt/Viessmann/6152487VDP00002_1.pdf", "Datenblatt")
      ],
      quellen: {
        db: src("Viessmann Datenblatt Vitodens 200-W Typ B2HF, B2KF, 6152487 DE 4/2021", "https://documents.unidomo.de/de/Datenblatt/Viessmann/6152487VDP00002_1.pdf")
      },
      auswahl: "Weit verbreitetes Gas-Brennwert-Wandgerät mit großem Modulationsbereich."
    },

    {
      id: "vaillant-ecotec-plus-vc-25cs-1-5",
      kategorie: "gas", merkmale: { technik: "brennwert", funktion: "heizung", regelung: "modulierend", aufstellung: "wand" },
      hersteller: "Vaillant", modell: "ecoTEC plus VC 25 CS/1-5",
      untertitel: "Gas-Brennwert-Wandgerät, Modulation 1:8, H2-ready 20 %",
      typ: "Gas-Brennwert-Wandgerät (Heizgerät)",
      stichworte: ["gastherme", "gas", "brennwert", "wandgerät", "ecotec", "ecotec plus", "vc", "vcw", "vci", "25cs", "ionidetect", "vaillant", "wasserstoff"],
      kennzahlen: [k("Nennwärmeleistung 50/30", "3,4–26,4 kW"), k("Modulation", "1:8"), k("Wasserstoff", "bis 20 % Beimischung"), k("Wandfläche", "0,32 m²")],
      specs: [
        r("Leistung", "Nennwärmeleistung 50/30 °C", "3,4 bis 26,4 kW", "fi"),
        r("Leistung", "Nennwärmeleistung 80/60 °C", "3 bis 24,7 kW", "fi"),
        r("Leistung", "Modulation", "1:8", "fi"),
        r("Brenner", "Verbrennungsregelung", "IoniDetect (erkennt Erdgasart und -qualität automatisch), elektronischer Gas-Luft-Verbund", "fi"),
        r("Brenner", "Gasart", "Erdgas E/LL; Beimischung von bis zu 20 % Wasserstoff möglich", "fi"),
        r("Effizienz", "Jahreszeitbedingte Raumheizungs-Energieeffizienz ηs (VC 25)", KA, "fi"),
        r("Maße", "Benötigte Wandfläche", "0,32 m²", "fi"),
        r("Maße", "Abmessungen, Gewicht", KA, "fi"),
        r("Betrieb", "Max. Vorlauftemperatur, Betriebsdruck", KA, "fi"),
        r("Allgemein", "Baureihe ecoTEC plus", "VC (Heizgerät) 10/15/20/25/30 kW; VCW (Kombi) 20/25 kW; VCI (Kombi mit 20-l-Schichtladespeicher) 20/25 kW", "fi"),
        r("Allgemein", "Kaskade", "Bis 120 kW, Mehrfachbelegung bis zu zehn Geräte", "fi")
      ],
      hinweise: [
        "Laut Vaillant verlängert die Verbrennungsregelung IoniDetect das Überprüfungsintervall durch den Schornsteinfeger auf drei Jahre.",
        "Technische Einzelwerte (Maße, Gewicht, Vorlauftemperatur) stehen in der Installations- und Wartungsanleitung ecoTEC plus 1-5, Kapitel Technische Daten."
      ],
      dokumente: [
        doc("Fachinfo ecoTEC exclusive / ecoTEC plus (PDF, 04/2023)", "https://www.vaillant.de/fachpartnernet/gh-banner/gas-brennwert-3/ecotec-fachinfo-vaillant-2304-2599883-2640072.pdf", "Fachinformation")
      ],
      quellen: {
        fi: src("Vaillant Fachinfo Gas-Brennwert ecoTEC (0020277106, 04/23)", "https://www.vaillant.de/fachpartnernet/gh-banner/gas-brennwert-3/ecotec-fachinfo-vaillant-2304-2599883-2640072.pdf")
      },
      auswahl: "Meistverbaute Vaillant-Gastherme, als Heizgerät, Kombi oder mit integriertem Speicher erhältlich."
    },

    {
      id: "bosch-condens-7000i-w-gc7000iw-24",
      kategorie: "gas", merkmale: { technik: "brennwert", funktion: "heizung", regelung: "modulierend", aufstellung: "wand" },
      hersteller: "Bosch", modell: "Condens 7000i W (GC7000iW 24)",
      untertitel: "Gas-Brennwert-Wandgerät, Modulation 14–100 %",
      typ: "Gas-Brennwert-Wandgerät (Heizgerät)",
      stichworte: ["gastherme", "gas", "brennwert", "wandgerät", "condens", "7000i", "gc7000iw", "junkers", "bosch", "kombi"],
      kennzahlen: [k("Nennwärmeleistung", "24 kW"), k("Modulation", "14–100 %"), k("ηs Raumheizung", "92 %"), k("Effizienzklasse", "A")],
      specs: [
        r("Leistung", "Nennwärmeleistung bei 80/60 °C", "24 kW", "fl"),
        r("Leistung", "Modulationsbereich (Baureihe)", "14 bis 100 % der Maximalleistung", "fl"),
        r("Effizienz", "Klasse Raumheizungs-Energieeffizienz", "A", "fl"),
        r("Effizienz", "Jahreszeitbedingte Raumheizungs-Energieeffizienz ηs", "92 %", "fl"),
        r("Maße", "Höhe × Breite × Tiefe (Baureihe)", "840 × 440 × 350 mm", "fl"),
        r("Ausstattung", "Integriert", "Ausdehnungsgefäß (nicht bei 42 kW), Sicherheitsventil, Pumpe, 3-Wege-Ventil", "fl"),
        r("Ausstattung", "Wärmeblock", "WB6 (< 30 kW)", "fl"),
        r("Allgemein", "Baureihe", "Heizung: GC7000iW 14 / 24 / 42 kW; Kombi: GC7000iW 24 C / 28 C / 35 C", "fl"),
        r("Allgemein", "Min. Leistung, Gewicht, Vorlauftemperatur, Abgasanschluss (24 kW)", KA, "fl")
      ],
      hinweise: [
        "Quelle ist ein Bosch-Flyer mit Stand 12/2018. Aktuelle Lieferbarkeit und gültige Daten beim Hersteller prüfen.",
        "Montage kompatibel zur Bosch-Junkers-Montageanschlussplatte (laut Flyer)."
      ],
      dokumente: [
        doc("Flyer Gas-Brennwertheizung Condens 7000i W (PDF, 12/2018)", "https://www.bosch-homecomfort.com/de/media/country_pool/dokumente/flyer-fachkunde/gas-brennwertheizung_condens_7000i_w.pdf", "Flyer")
      ],
      quellen: {
        fl: src("Bosch Thermotechnik: Flyer Gas-Brennwertheizung Condens 7000i W (8 737 710 027, 12.18)", "https://www.bosch-homecomfort.com/de/media/country_pool/dokumente/flyer-fachkunde/gas-brennwertheizung_condens_7000i_w.pdf")
      },
      auswahl: "Häufig verbaute Bosch-Gastherme im Bestand, als Heiz- und Kombigerät."
    },

    /* ============================ ÖLHEIZUNG ============================ */
    {
      id: "viessmann-vitoladens-300-c",
      kategorie: "oel", merkmale: { leistung: ["zweistufig", "modulierend"], verbrennung: "blau", zerstaeubung: null },
      hersteller: "Viessmann", modell: "Vitoladens 300-C (BC3B / J3RB)",
      untertitel: "Öl-Brennwertkessel mit Compact-Blaubrenner",
      typ: "Öl-Brennwertkessel, bodenstehend",
      stichworte: ["öl", "ölheizung", "ölbrenner", "brennwert", "blaubrenner", "zweistufig", "modulierend", "vitoladens", "300-c", "bc3b", "j3rb", "hvo", "viessmann"],
      kennzahlen: [k("Leistung zweistufig", "12,9–28,9 kW"), k("Leistung modulierend", "10,3–28,9 kW"), k("Norm-Nutzungsgrad", "bis 93 % (Hs)"), k("Effizienzklasse", "A")],
      specs: [
        r("Leistung", "Nennwärmeleistung, zweistufig (Typ BC3B)", "12,9 bis 28,9 kW", "web"),
        r("Leistung", "Nennwärmeleistung, modulierend (Typ J3RB)", "10,3 bis 28,9 kW", "web"),
        r("Brenner", "Brennerart", "Compact-Blaubrenner, zweistufig (BC3B) oder modulierend (J3RB)", "web"),
        r("Brenner", "Zerstäubung", KA, "web"),
        r("Effizienz", "Norm-Nutzungsgrad", "bis 93 % (Hs)", "web"),
        r("Effizienz", "Energieeffizienzklasse", "A", "web"),
        r("Brennstoff", "Zulässige Brennstoffe", "Alle handelsüblichen schwefelarmen Heizöle EL", "web"),
        r("Brennstoff", "Bio-Anteil", "Heizöl EL A Bio mit bis zu 20 % biogenen Anteilen (FAME)", "web"),
        r("Brennstoff", "Paraffinische Heizöle (DIN/TS 51603-8)", "Bis zu 100 %, z. B. HVO oder XtL", "web"),
        r("Aufstellung", "Betriebsweise", "Raumluftabhängig und raumluftunabhängig", "web"),
        r("Aufstellung", "Anschlüsse", "Alle Anschlüsse oben, Abgas- und Zuluftführung nach oben", "web"),
        r("Maße", "Abmessungen, Gewicht, Kesselwasserinhalt", KA, "web"),
        r("Betrieb", "Max. Vorlauftemperatur, Betriebsdruck, elektr. Leistungsaufnahme", KA, "web")
      ],
      hinweise: [
        "Die Produktseite nennt nur den Leistungsbereich der Baureihe. Werte je Kesselgröße stehen im aktuellen Viessmann-Datenblatt."
      ],
      dokumente: [
        doc("Produktseite Vitoladens 300-C", "https://www.viessmann.de/de/produkte/oelheizung/vitoladens-300-c.ext.html", "Produktseite")
      ],
      quellen: {
        web: src("Viessmann: Vitoladens 300-C Öl-Brennwertkessel (Produktseite)", "https://www.viessmann.de/de/produkte/oelheizung/vitoladens-300-c.ext.html")
      },
      auswahl: "Öl-Brennwertkessel wahlweise mit zwei- oder modulierendem Blaubrenner, HVO-tauglich."
    },

    {
      id: "buderus-logano-plus-kb195i-2",
      kategorie: "oel", merkmale: { leistung: "zweistufig", verbrennung: "blau", zerstaeubung: null },
      hersteller: "Buderus", modell: "Logano plus KB195i.2 (19 / 25 kW)",
      untertitel: "Öl-Brennwertkessel, zweistufiger Blaubrenner, 88 kg",
      typ: "Öl-Brennwertkessel, bodenstehend",
      stichworte: ["öl", "ölheizung", "ölbrenner", "brennwert", "blaubrenner", "zweistufig", "logano", "kb195i", "kb195i.2", "hybrid", "buderus", "hvo"],
      kennzahlen: [k("Leistungsgrößen", "19 / 25 kW"), k("ηs Raumheizung", "94 % / 95 %"), k("Gewicht", "88 kg"), k("Aufstellfläche", "0,39 m²")],
      specs: [
        r("Leistung", "Leistungsgrößen", "19 kW und 25 kW", "pr"),
        r("Brenner", "Brennerart (19 und 25 kW)", "Zweistufiger Öl-Blaubrenner, werkseitig warm geprüft", "pr"),
        r("Brenner", "Zerstäubung", KA, "pr"),
        r("Effizienz", "Jahreszeitbedingte Raumheizungs-Energieeffizienz KB195i.2", "19 kW: 94 % · 25 kW: 95 %", "lv"),
        r("Brennstoff", "Zugelassene Brennstoffe", "Heizöl schwefelarm (< 0,05 %) nach DIN 51603, Heizöl EL A Bio 20 nach DIN SPEC 51603-6, paraffinisches Heizöl nach DIN TS 51603-8", "lv"),
        r("Maße", "Gewicht", "88 kg", "pr"),
        r("Maße", "Aufstellfläche", "0,39 m²", "pr"),
        r("Aufstellung", "Betriebsweise", "Raumluftabhängig und raumluftunabhängig", "lv"),
        r("Aufstellung", "Mindestabstände Aufstellraum", "≥ 300 mm seitlich/hinten, ≥ 700 mm vorne", "lv"),
        r("Abgas", "Ansetzbarer Förderdruck für Abgasberechnung", "50 Pa", "lv"),
        r("Sicherheit", "Werkseitig", "Kesselsicherheits-Set (Sicherheitsventil, Manometer, Minimaldruckwächter); nur Ausdehnungsgefäß nötig", "lv"),
        r("Ölversorgung", "Nennweite Ölleitung / max. Saughöhe", "DN6 bis DN8 / 3,50 m", "lv"),
        r("Ölversorgung", "Max. Zulaufdruck / Rücklaufdruck / Saugwiderstand", "0,5 bar / 1,0 bar / 0,4 bar", "lv"),
        r("Hydraulik", "Füllwasser", "Unbehandeltes Leitungswasser zulässig bis 40 l/kW spezifischem Anlagenvolumen", "lv"),
        r("Hydraulik", "Anlagenbauart", "Nur geschlossene Anlagen", "lv"),
        r("Allgemein", "Erweiterung", "Zum Wärmepumpen-Hybrid erweiterbar; auf Gas umrüstbar (Umrüstset)", "pr")
      ],
      hinweise: [
        "Laut Buderus kann bei Heizöl schwefelarm auf eine Neutralisation des Kondensats verzichtet werden. Einschränkungen: Kleinkläranlagen und Materialanforderungen der Abwasserleitung.",
        "Ölfilter nicht im Druckbetrieb einsetzen, wenn eine zusätzliche Förderpumpe in der Vorlaufleitung arbeitet (Herstellerhinweis).",
        "Bei Fußbodenheizung mit nicht sauerstoffdichten Rohren Systemtrennung per Wärmetauscher einbauen."
      ],
      dokumente: [
        doc("Leistungsversprechen / Einbau-Check Logano plus KB195i.2 (PDF, 2024)", "https://www.buderus.de/resource/blob/98772/6008359e5042f916dd97e3b9c981c508/PR24001-Buderus-NPF-KB195i.2-2024-RZ20240123.pdf", "Planungshilfe"),
        doc("Presseinformation Logano plus KB195i 19 und 25 kW (PDF, 11.12.2020)", "https://www.Buderus.de/resource/blob/5838/b348b441054511555463777d326afbf0/buderus-logano-plus-kb195i.pdf", "Presseinformation")
      ],
      quellen: {
        lv: src("Buderus: Öl-Brennwertkessel Logano plus KB195i.2, Leistungsversprechen (PR24001, 01/2024)", "https://www.buderus.de/resource/blob/98772/6008359e5042f916dd97e3b9c981c508/PR24001-Buderus-NPF-KB195i.2-2024-RZ20240123.pdf"),
        pr: src("Buderus Presseinformation: Logano plus KB195i, 19 und 25 kW (11.12.2020)", "https://www.Buderus.de/resource/blob/5838/b348b441054511555463777d326afbf0/buderus-logano-plus-kb195i.pdf")
      },
      auswahl: "Sehr leichter, kompakter Öl-Brennwertkessel für den Austausch, hybridfähig."
    },

    {
      id: "bosch-olio-condens-7000-f-18",
      kategorie: "oel", merkmale: { leistung: null, verbrennung: "blau", zerstaeubung: null },
      hersteller: "Bosch", modell: "Olio Condens 7000 F (OC7000F 18)",
      untertitel: "Öl-Brennwertkessel mit Blaubrenner, 18–49 kW",
      typ: "Öl-Brennwertkessel, bodenstehend",
      stichworte: ["öl", "ölheizung", "ölbrenner", "brennwert", "blaubrenner", "olio", "condens", "7000 f", "oc7000f", "cw 400", "bosch"],
      kennzahlen: [k("Nennwärmeleistung 50/30", "18,5 kW"), k("ηs Raumheizung", "90 %"), k("Effizienzklasse", "A"), k("Gewicht", "156 kg")],
      specs: [
        r("Leistung", "Nennwärmeleistung Qn 50/30 °C · 80/60 °C", "18,5 kW · 17,7 kW", "br"),
        r("Leistung", "Nennwärmebelastung", "18,2 kW", "br"),
        r("Leistung", "Baureihe", "OC7000F 18 / 22 / 30 / 35 / 49 (18 bis 49 kW)", "br"),
        r("Brenner", "Brennerart", "Öl-Brennwert-Blaubrenner, nahezu rußfrei, niedrige NOx- und CO-Werte", "br"),
        r("Brenner", "Leistungsregelung / Zerstäubung", KA, "br"),
        r("Effizienz", "Klasse / ηs Raumheizung", "A / 90 %", "br"),
        r("Brennstoff", "Heizöl", "Heizöl EL Standard und EL schwefelarm", "web"),
        r("Schall", "Schallleistung im Innenraum", "60 dB(A)", "br"),
        r("Betrieb", "Zulässige Vorlauftemperatur / Betriebsdruck", "100 °C / 3 bar", "br"),
        r("Betrieb", "Wasserinhalt", "26,3 l", "br"),
        r("Abgas", "Abgasrohr / Luftanschluss", "Ø 80 mm / Ø 125 mm", "br"),
        r("Abgas", "Abgastemperatur 55/30 °C · 80/60 °C", "52 °C · 75 °C", "br"),
        r("Anschlüsse", "Kessel Vorlauf/Rücklauf", "Rp 1¼ / G 1", "br"),
        r("Maße", "Höhe × Breite × Tiefe", "914 × 600 × 804 mm", "br"),
        r("Maße", "Gewicht", "156 kg", "br"),
        r("Regelung", "Regler", "CW 400 mit Touch-Display; bis 4 Heizkreise, 2 Warmwasserkreise (Module optional)", "br"),
        r("Aufstellung", "Betriebsweise", "Raumluftunabhängiger Betrieb möglich", "web")
      ],
      hinweise: [
        "Die Werte stammen aus der slowenischen Bosch-Broschüre (übersetzt). Die österreichische Produktseite nennt für die 35-kW-Variante eine max. Vorlauftemperatur von 85 °C. Für die Anlage gilt die Installationsanleitung der gelieferten Variante."
      ],
      dokumente: [
        doc("Produktseite Olio Condens 7000 F (Bosch Österreich)", "https://www.bosch-homecomfort.com/at/de/ocs/wohngebaeude/olio-condens-7000-f-985413-p/", "Produktseite"),
        doc("Broschüre Olio Condens 7000 F (PDF, slowenisch)", "https://www.bosch-homecomfort.com/si/media/country_pool/service/catalogues-and-brochures/olio_condens_7000_f.pdf", "Broschüre")
      ],
      quellen: {
        br: src("Bosch: Broschüre Olio Condens 7000 F (Slowenien), technische Daten", "https://www.bosch-homecomfort.com/si/media/country_pool/service/catalogues-and-brochures/olio_condens_7000_f.pdf"),
        web: src("Bosch Österreich: Olio Condens 7000 F (Produktseite)", "https://www.bosch-homecomfort.com/at/de/ocs/wohngebaeude/olio-condens-7000-f-985413-p/")
      },
      auswahl: "Öl-Brennwertkessel mit Blaubrenner in fünf Leistungsgrößen, auch für Mehrfamilienhäuser."
    },

    /* ============================ PELLETANLAGEN ============================ */
    {
      id: "eta-epe-7",
      kategorie: "pellet", merkmale: { bauart: "kessel", technik: null, zufuhr: "saug" },
      hersteller: "ETA", modell: "ePE 7 (Baureihe ePE 7–20 kW)",
      untertitel: "Pelletkessel mit Saugsystem, 2,2–7,2 kW",
      typ: "Pelletkessel",
      stichworte: ["pellet", "pelletkessel", "pelletheizung", "holz", "biomasse", "epe", "eta", "saugsystem", "enplus"],
      kennzahlen: [k("Nennwärmeleistung", "2,2–7,2 kW"), k("Wirkungsgrad Teil-/Nennlast", "95,4 / 96,4 %"), k("Effizienzklasse (Verbund)", "A++"), k("Gewicht", "258 kg")],
      specs: [
        r("Leistung", "Nennwärmeleistungsbereich ePE 7", "2,2 bis 7,2 kW", "td"),
        r("Leistung", "Baureihe ePE 7 / 9 / 11 / 13", "2,2–7,2 / 2,7–9 / 3,2–10,8 / 3,8–12,6 kW", "td"),
        r("Effizienz", "Wirkungsgrad Teillast / Nennlast", "95,4 % / 96,4 %", "td"),
        r("Effizienz", "Energieeffizienzklasse Verbundanlage", "A++", "td"),
        r("Effizienz", "Brennwerttechnik", KA, "td"),
        r("Brennstoff", "Geeignete Brennstoffe", "Pellets EN ISO 17225-2-A1, ENplus-A1", "td"),
        r("Pelletzufuhr", "Zufuhr", "Saugleitung und Rückluft DN50", "td"),
        r("Pelletzufuhr", "Zwischenbehälter am Kessel (netto)", "30 kg (147 kWh)", "td"),
        r("Pelletzufuhr", "Max. Entfernung zum Pelletlager", "20 m", "td"),
        r("Maße", "Einbringmaße B × T × H", "650 × 635 × 1530 mm", "td"),
        r("Maße", "Gewicht", "258 kg", "td"),
        r("Betrieb", "Wasserinhalt", "37 l", "td"),
        r("Betrieb", "Max. zulässiger Betriebsdruck", "3 bar", "td"),
        r("Betrieb", "Einstellbereich Kesseltemperaturregler", "70 bis 90 °C", "td"),
        r("Betrieb", "Kesselklasse", "5 nach EN 303-5", "td"),
        r("Abgas", "Erforderlicher Kaminzug", "> 2 Pa (über 25 Pa Zugbegrenzer empfohlen)", "td"),
        r("Abgas", "Raumluftunabhängiger Betrieb", "Möglich, Luftanschluss DN80 (dann kein Zugbegrenzer)", "td"),
        r("Asche", "Aschebehältervolumen", "17,5 l", "td"),
        r("Elektrik", "Leistungsaufnahme Teillast / Nennlast", "24 / 39 W (mit Partikelabscheider 36 / 60 W)", "td"),
        r("Elektrik", "Leistungsaufnahme Bereitschaft", "7 W", "td"),
        r("Elektrik", "Anschluss", "1 × 230 V / 50 Hz / 13 A", "td")
      ],
      hinweise: [
        "Wird der Kessel raumluftunabhängig betrieben, darf laut ETA kein Zugbegrenzer installiert werden.",
        "Wartungsbereich laut Datenblatt freihalten. Fest installierte Bauteile im Wartungsbereich erhöhen den Reinigungsaufwand."
      ],
      dokumente: [
        doc("Technische Daten Pelletskessel ETA ePE (PDF)", "https://www.eta.co.at/fileadmin/user_upload/documents/epe-technische-daten-de.pdf", "Datenblatt")
      ],
      quellen: {
        td: src("ETA Heiztechnik: Technische Daten Pelletskessel ePE 7 bis 13 kW", "https://www.eta.co.at/fileadmin/user_upload/documents/epe-technische-daten-de.pdf")
      },
      auswahl: "Kompakter Pelletkessel eines Biomasse-Spezialisten, kleinste Baugröße für Häuser mit geringem Wärmebedarf."
    },

    {
      id: "oekofen-pellematic-condens-10",
      kategorie: "pellet", merkmale: { bauart: "kessel", technik: "brennwert", zufuhr: null },
      hersteller: "ÖkoFEN", modell: "Pellematic Condens 10 (Baureihe 10–18 kW)",
      untertitel: "Pellet-Brennwertkessel, A++",
      typ: "Pellet-Brennwertkessel",
      stichworte: ["pellet", "pelletkessel", "pelletheizung", "brennwert", "condens", "pellematic", "ökofen", "oekofen", "okofen", "biomasse"],
      kennzahlen: [k("Nennwärmeleistung", "10 kW (30 %: 3 kW)"), k("ηs Raumheizung", "92 %"), k("Effizienzklasse", "A++"), k("Gewicht", "294 kg")],
      specs: [
        r("Leistung", "Nennwärmeleistung / bei 30 % Last", "10 kW / 3 kW", "td"),
        r("Leistung", "Baureihe", "10 / 12 / 14 / 16 / 18 kW", "td"),
        r("Effizienz", "Brennwertkessel", "ja", "td"),
        r("Effizienz", "Energieeffizienzklasse / EEI", "A++ / 135", "td"),
        r("Effizienz", "Raumheizungs-Jahresnutzungsgrad ηs (Hs)", "92 %", "td"),
        r("Effizienz", "Brennstoff-Wirkungsgrad Nennlast / 30 % (Hs)", "99,2 % / 95,6 %", "td"),
        r("Brennstoff", "Pellets", "Reines Holz nach EN 17225-2, Klasse A1 (Ø 6 ±1 mm, Länge ≤ 40 mm)", "td"),
        r("Pelletzufuhr", "Pelletinhalt Zwischenbehälter", "32 kg", "td"),
        r("Betrieb", "Wasserinhalt", "72 l", "td"),
        r("Betrieb", "Kesseltemperatur / min. Rücklauftemperatur", "28–85 °C / 5 °C", "td"),
        r("Betrieb", "Max. Betriebsdruck / Prüfdruck", "3 bar / 4,6 bar", "td"),
        r("Abgas", "Abgasanschluss am Kessel", "132 mm (innen)", "td"),
        r("Abgas", "Kamin", "Min. Ø 130 mm laut Kaminberechnung; feuchtebeständig, für Brennwert und feste Brennstoffe, N1 oder P1", "td"),
        r("Abgas", "Abgastemperatur Nennlast Brennwert-/Heizwertbetrieb", "40–80 °C / 60–90 °C", "td"),
        r("Maße", "Tiefe × Höhe × Breite", "724 × 1408 × 732 mm", "td"),
        r("Maße", "Gewicht mit Verkleidung, Zwischenbehälter und Brenner", "294 kg", "td"),
        r("Maße", "Mindest-Türbreite Einbringung", "> 40 cm (alles demontiert) bis > 73 cm (ohne Demontage)", "td"),
        r("Elektrik", "Anschluss / Hauptantrieb / Standby", "230 V AC, 50 Hz, 16 A / 40 W / 7 W", "td"),
        r("Elektrik", "Hilfsstrom Nennlast / 30 % / Bereitschaft", "0,024 / 0,015 / 0,007 kW", "td"),
        r("Asche", "Ascheinhalt Aschebox", "6 kg", "td")
      ],
      hinweise: [
        "Kondensat und Abgasanlage: Der Kamin muss feuchtebeständig und für Brennwert geeignet sein. Die Verbindungsleitung muss mindestens 20 Pa überdruckdicht sein.",
        "Laut ÖkoFEN ist zu Bauteilen aus brennbaren Baustoffen kein Abstand nötig, weil bei Nennleistung keine höheren Temperaturen als 85 °C auftreten. Mindestabstände zum Abgasrohr bleiben bestehen."
      ],
      dokumente: [
        doc("Technische Daten Pellematic Condens 10–18 kW (PDF, gültig ab 06/2025)", "https://oekofen.com/assets/download/Deutsch/PellematicCondens/TechnischeDaten/TD_Condens_de_aktuell.pdf", "Datenblatt"),
        doc("Planungsmappe Pellematic Condens 10–32 kW (PDF)", "https://www.oekofen.com/assets/download/Deutsch/PellematicCondens/Planungsunterlagen/Planungsmappe_Condens_10-32_DE_aktuell.pdf", "Planungsunterlage")
      ],
      quellen: {
        td: src("ÖkoFEN: Technische Daten Pellematic Condens 10–18 kW, Version gültig ab 06/2025", "https://oekofen.com/assets/download/Deutsch/PellematicCondens/TechnischeDaten/TD_Condens_de_aktuell.pdf")
      },
      auswahl: "Pellet-Brennwertkessel mit Effizienzklasse A++ vom Pellet-Spezialisten."
    },

    {
      id: "viessmann-vitoligno-300-c-12",
      kategorie: "pellet", merkmale: { bauart: "kessel", technik: null, zufuhr: ["saug", "hand"] },
      hersteller: "Viessmann", modell: "Vitoligno 300-C (2,4–12 kW)",
      untertitel: "Pelletkessel, Saugsystem oder Sackbefüllung",
      typ: "Pelletkessel",
      stichworte: ["pellet", "pelletkessel", "pelletheizung", "vitoligno", "300-c", "ecotronic", "saugsystem", "sackware", "viessmann", "biomasse"],
      kennzahlen: [k("Nenn-Wärmeleistung", "2,4–12 kW"), k("Wirkungsgrad Voll-/Teillast", "95,1 / 94,5 %"), k("Effizienzklasse", "A+"), k("Gewicht", "310 kg")],
      specs: [
        r("Leistung", "Nenn-Wärmeleistungsbereich", "2,4 bis 12 kW", "db"),
        r("Effizienz", "Wirkungsgrad Voll-Last / Teillast", "95,1 % / 94,5 %", "db"),
        r("Effizienz", "Energieeffizienzklasse", "A+", "db"),
        r("Pelletzufuhr", "Zufuhr", "Serienmäßig Saugsystem mit eingebauter Saugturbine; umrüstbar auf manuelle Befüllung mit Sackware", "db"),
        r("Pelletzufuhr", "Inhalt Pelletbehälter", "32 kg", "db"),
        r("Betrieb", "Vorlauftemperatur zulässig / max. einstellbar / minimal", "100 °C / 85 °C / 60 °C", "db"),
        r("Betrieb", "Zulässiger Betriebsdruck", "3 bar (0,3 MPa)", "db"),
        r("Betrieb", "Kesselklasse nach DIN EN 303-5", "5", "db"),
        r("Betrieb", "Inhalt Kesselwasser", "45 l", "db"),
        r("Maße", "Gesamtlänge × Gesamtbreite × Gesamthöhe", "770 × 850 × 1233 mm", "db"),
        r("Maße", "Mindestraumhöhe", "1800 mm", "db"),
        r("Maße", "Gesamtgewicht mit Verkleidung / Einbringgewicht ohne Verkleidung", "310 kg / 270 kg", "db"),
        r("Asche", "Volumen Aschebehälter", "ca. 50 l", "db"),
        r("Elektrik", "Leistungsaufnahme Nennlast / Teillast 30 % / Standby", "65 W / 46 W / 13 W", "db"),
        r("Elektrik", "Max. Leistungsaufnahme Zündung / Saugturbine", "300 W / 1450 W", "db"),
        r("Abgas", "Abgasstutzen (außen)", "Ø 100 mm", "db"),
        r("Abgas", "Mittlere Abgastemperatur Nennlast / Teillast", "120 °C / 80 °C", "db"),
        r("Abgas", "Zugbegrenzer", "Erforderlich bei Förderdruck im Schornstein > 0,15 mbar (15 Pa)", "db"),
        r("Aufstellung", "Raumluftunabhängiger Betrieb", "Mit Nachrüst-Set Luftansaugung (Zubehör)", "db"),
        r("Regelung", "Regelung", "Ecotronic, witterungsgeführt", "web")
      ],
      hinweise: [
        "Die 12-kW-Ausführung ist für Eckwandaufstellung geeignet, alle Anschlüsse liegen oben (laut Produktseite).",
        "Aschebox laut Datenblatt nur ein- bis zweimal jährlich entleeren."
      ],
      dokumente: [
        doc("Datenblatt Vitoligno 300-C 2,4 bis 12,0 kW (5513880 DE 3/2024, PDF über Händler)", "https://assets.heizung-billiger.de/documents/5513880VDP00010_1.pdf", "Datenblatt"),
        doc("Produktseite Vitoligno 300-C", "https://www.viessmann.de/de/wohngebaeude/festbrennstoffkessel/pelletkessel/vitoligno-300-c.ext.html", "Produktseite")
      ],
      quellen: {
        db: src("Viessmann Datenblatt Vitoligno 300-C, 2,4 bis 12,0 kW, 5513880 DE 3/2024", "https://assets.heizung-billiger.de/documents/5513880VDP00010_1.pdf"),
        web: src("Viessmann: Vitoligno 300-C (Produktseite)", "https://www.viessmann.de/de/wohngebaeude/festbrennstoffkessel/pelletkessel/vitoligno-300-c.ext.html")
      },
      auswahl: "Kompakter Pelletkessel, auch ohne Lagerraum per Sackbefüllung nutzbar."
    }
  ];

  window.PV_DATA = {
    meta: {
      stand: "Dezember 2026",
      version: "0.2 (Beispieldaten)",
      hinweis: "Beispieldaten aus öffentlich zugänglichen Quellen (Herstellerdatenblätter, Stiftung Warentest). Maßgeblich sind immer die aktuellen Herstellerunterlagen und die geltenden Normen/Vorschriften."
    },
    kategorien: KATEGORIEN,
    hersteller: HERSTELLER,
    geraete: DEVICES
  };
})();
