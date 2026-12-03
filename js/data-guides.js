/* ==========================================================================
   Allgemeine Anleitungen für Monteure (nach Gerätetyp)
   - Allgemein-fachlich gehalten. Es stehen bewusst KEINE herstellerspezifischen
     Drehmomente, Abstände o. Ä. hier. Diese Werte stehen immer in der
     Montageanleitung des jeweiligen Herstellers (siehe "Dokumente").
   - Später lizenzierbar: diese Datei kann später vom Server geladen werden.
   ========================================================================== */
window.PV_GUIDES = {
  "wp-luft-wasser": {
    titel: "Luft-Wasser-Wärmepumpe (Monoblock, Kältemittel R290): Montage, Inbetriebnahme, Wartung",
    sicherheit: "R290 (Propan) ist brennbar. Arbeiten am Kältekreis nur mit der vom Hersteller und den Vorschriften geforderten Qualifikation. Zündquellen vermeiden, Schutzbereiche und Abstände zu Öffnungen laut Herstellerangaben einhalten. Elektroarbeiten nur durch Elektrofachkräfte.",
    abschnitte: [
      {
        id: "montage", titel: "Montage", offen: true,
        schritte: [
          "Planung prüfen: Raumweise Heizlastberechnung (z. B. nach DIN EN 12831) und Auslegung der Wärmepumpe liegen vor. Eine zu große Wärmepumpe läuft häufiger im Takt und arbeitet ineffizienter.",
          "Aufstellort des Außengeräts wählen: Herstellerangaben zu Abständen, Schutzbereichen (R290), Luftführung (Luftkurzschluss vermeiden) und Schallausbreitung beachten. Immissionsrichtwerte (z. B. TA Lärm) und Nachbarbebauung einplanen.",
          "Tragfähiges, ebenes und frostsicheres Fundament bzw. Konsole herstellen, Gewicht und Schwingungsentkopplung laut Datenblatt berücksichtigen. Kondensat beim Abtauen sicher ableiten (nicht auf Gehwege, Frostfreiheit der Ableitung).",
          "Heizungsleitungen zwischen Außengerät und Gebäude (Monoblock) mit ausreichendem Querschnitt, Dämmung und frostsicherer Verlegung ausführen. Mindestvolumenstrom und Anschlussgrößen aus dem Datenblatt einhalten.",
          "Hydraulik nach Herstellerschema aufbauen: Absperrungen, Schmutzfänger/Filter, Entlüfter, Sicherheitsgruppe, Ausdehnungsgefäß, ggf. Pufferspeicher und Trinkwarmwasserspeicher gemäß Planung.",
          "Elektrische Zuleitung und Absicherung gemäß Datenblatt (Leitungsquerschnitt, Leitungsschutz, ggf. geforderter RCD-Typ). Steuer- und Fühlerleitungen getrennt von Leistungsleitungen führen."
        ]
      },
      {
        id: "inbetriebnahme", titel: "Inbetriebnahme", offen: false,
        schritte: [
          "Hydraulik spülen, befüllen und entlüften. Wasserqualität nach Herstellervorgaben und VDI 2035 beachten. Anlagendruck prüfen und dokumentieren.",
          "Dichtheitsprüfung der wasserführenden Verbindungen. Frostschutzmaßnahmen kontrollieren (Dämmung, ggf. Frostschutzmittel nur nach Herstellerfreigabe).",
          "Hydraulischen Abgleich durchführen und Volumenströme prüfen. Mindestvolumenstrom sicherstellen.",
          "Elektrische Anschlüsse, Schutzmaßnahmen und Drehfeld (bei 400 V) prüfen. Außen- und Vorlauffühler kontrollieren.",
          "Heizkurve/Vorlauftemperatur so niedrig wie möglich einstellen, Betriebsarten und Zeitprogramme, Warmwasserbereitung und ggf. Heizstab-Freigabe nach Herstellervorgaben parametrieren.",
          "Probelauf: Heiz- und Warmwasserbetrieb sowie das Abtauverhalten beobachten. Auf Geräusche, Vibrationen, Leckagen und Fehlermeldungen achten.",
          "Inbetriebnahmeprotokoll ausfüllen, Anlagenkennwerte dokumentieren, Betreiber einweisen und alle Unterlagen übergeben."
        ]
      },
      {
        id: "wartung", titel: "Wartung und Prüfung", offen: false,
        schritte: [
          "Wartungsintervalle und -umfang nach Herstellervorgabe und geltenden Vorschriften einhalten.",
          "Außengerät: Luftein- und -austritt sowie Verdampfer frei von Laub, Schmutz, Schnee und Eis halten. Lamellen nicht beschädigen. Kondensatablauf prüfen.",
          "Hydraulik: Anlagendruck, Schmutzfänger/Filter, Entlüftung, Sicherheitsgruppe und Ausdehnungsgefäß prüfen. Wasserqualität bei Bedarf kontrollieren.",
          "Elektrik: Klemmen und Anschlüsse, Fühlerwerte und Schutzeinrichtungen kontrollieren.",
          "Kältekreis: Dichtheitskontrollen und Arbeiten am Kältemittelkreis nur durch qualifiziertes Fachpersonal nach Herstellerangaben.",
          "Software-/Firmware-Stand prüfen, Fehlerspeicher auslesen, Betriebsdaten (Laufzeiten, Temperaturen, Arbeitszahl, soweit verfügbar) auf Auffälligkeiten prüfen."
        ]
      },
      {
        id: "fehler", titel: "Häufige Fehler", offen: false,
        schritte: [
          "Überdimensionierte Wärmepumpe oder fehlende Heizlastberechnung → Takten, schlechte Effizienz.",
          "Kein hydraulischer Abgleich bzw. zu hohe Vorlauftemperatur → unnötig hoher Stromverbrauch.",
          "Außengerät falsch aufgestellt (Luftkurzschluss, zu nah an Wänden oder Grenzen, Schallreflexion) → Leistungs- und Lärmprobleme.",
          "Kondensat wird nicht frostsicher abgeleitet → Eisbildung an Gerät oder Gehweg.",
          "Mindestvolumenstrom unterschritten (zu kleine Leitungen, verschmutzte Filter, Luft im System) → Störungen und Hochdruckabschaltungen.",
          "Frostschutz der Außenleitungen unzureichend (Dämmung, Leitungsverlegung).",
          "R290-Schutzbereiche oder Qualifikation für Arbeiten am Kältekreis nicht beachtet."
        ]
      }
    ]
  },

  "gas-brennwert": {
    titel: "Gas-Brennwerttherme: Montage, Inbetriebnahme, Wartung",
    sicherheit: "Arbeiten an Gasanlagen nur durch ein beim Gasnetzbetreiber eingetragenes Installationsunternehmen (Installateurverzeichnis). Vor Arbeiten an gasführenden Teilen Gaszufuhr absperren und gegen Wiedereinschalten sichern. Bei Gasgeruch: keine Schalter betätigen, kein offenes Feuer, Fenster öffnen, Haus verlassen, Netzbetreiber-Notruf anrufen. Elektroarbeiten nur durch Elektrofachkräfte.",
    abschnitte: [
      {
        id: "montage", titel: "Montage", offen: true,
        schritte: [
          "Herstellerunterlagen bereitlegen: Planungs- bzw. Installationsanleitung, Abgasbeiheft und Datenblatt der gelieferten Leistungsgröße.",
          "Aufstellraum prüfen: Raumgröße, Verbrennungsluftversorgung (raumluftabhängig oder raumluftunabhängig) und Aufstellbedingungen nach TRGI (DVGW G 600), Landesbauordnung und Feuerungsverordnung.",
          "Gerät nur mit dem vom Hersteller vorgesehenen Montage- bzw. Anschluss-Set an tragfähiger Wand montieren. Seitliche und frontale Wartungsabstände laut Anleitung einhalten.",
          "Gasleitung nach TRGI dimensionieren und verlegen. Thermisch auslösende Absperreinrichtung (TAE) vor dem Gerät vorsehen, soweit gefordert.",
          "Abgasanlage nur mit dem vom Hersteller zugelassenen System (Durchmesser, max. Länge, Anzahl Umlenkungen laut Abgasbeiheft) ausführen. Abgasleitung mit Gefälle zum Gerät verlegen, damit Kondensat zurückläuft.",
          "Kondensatablauf mit Siphon an das Abwassernetz anschließen. Neutralisation nach örtlicher Satzung und DWA-A 251 prüfen.",
          "Heizungsseitig Absperrungen, Schmutzfänger und ggf. Systemtrennung bzw. hydraulische Weiche nach Herstellerschema einbauen. Sicherheitsventil-Ablauf sichtbar und frostfrei führen.",
          "Elektroanschluss nach Anleitung (Netz, Außenfühler, Regler, Speicherfühler). Steuer- und Netzleitungen getrennt führen."
        ]
      },
      {
        id: "inbetriebnahme", titel: "Inbetriebnahme", offen: false,
        schritte: [
          "Heizungsanlage spülen, befüllen und entlüften. Füllwasser nach VDI 2035 und Herstellervorgabe aufbereiten, Anlagendruck einstellen und dokumentieren.",
          "Gasleitung auf Dichtheit prüfen (Belastungs- und Dichtheitsprüfung nach TRGI) und entlüften.",
          "Gasart und Anschlussdruck (Ruhe- und Fließdruck) am Gerät messen und mit den Angaben im Datenblatt vergleichen. Gasart ggf. an der Regelung bzw. mit Umstellsatz umstellen.",
          "Abgasmessung durchführen (CO2 bzw. O2, CO). Werte mit den Sollwerten der Herstelleranleitung vergleichen. Ringspaltmessung bei raumluftunabhängigem Betrieb.",
          "Siphon vor dem ersten Brennerstart mit Wasser füllen (sonst Abgasaustritt möglich).",
          "Heizkurve, maximale Heizleistung (an Heizlast anpassen), Pumpenkennlinie und Warmwasser parametrieren. Hydraulischen Abgleich durchführen.",
          "Betreiber einweisen, Inbetriebnahmeprotokoll ausfüllen. Abnahme durch den Bezirksschornsteinfeger veranlassen (Feuerstättenschau / Bescheinigung nach Landesrecht)."
        ]
      },
      {
        id: "wartung", titel: "Wartung und Prüfung", offen: false,
        schritte: [
          "Wartung nach Herstellerintervall (meist jährlich) und Wartungsanleitung durchführen.",
          "Brenner, Wärmetauscher und Kondensatweg (Siphon, Neutralisation) reinigen bzw. prüfen. Dichtungen beim Öffnen der Brennkammer laut Anleitung tauschen.",
          "Zünd- und Ionisationselektrode prüfen, Abstände nach Herstellervorgabe einstellen bzw. Elektroden tauschen.",
          "Gasanschlussdruck und Abgaswerte messen und dokumentieren. Abgasanlage auf Dichtheit und Durchgängigkeit prüfen.",
          "Ausdehnungsgefäß-Vordruck, Anlagendruck und Sicherheitsventil prüfen. Fehlerspeicher auslesen."
        ]
      },
      {
        id: "fehler", titel: "Häufige Fehler", offen: false,
        schritte: [
          "Siphon nicht gefüllt → Abgase können über den Kondensatablauf austreten.",
          "Gerät zu groß eingestellt bzw. Maximalleistung nicht an die Heizlast angepasst → häufiges Takten, mehr Verschleiß.",
          "Abgasleitung ohne Gefälle oder über der zulässigen Länge → Kondensat staut sich, Störabschaltung.",
          "Gasart oder Anschlussdruck nicht geprüft → unsaubere Verbrennung, hohe CO-Werte.",
          "Kein hydraulischer Abgleich, zu hohe Rücklauftemperatur → Brennwertnutzung geht verloren.",
          "Kondensatleitung ohne Gefälle oder frostgefährdet verlegt."
        ]
      }
    ]
  },

  "oel-brennwert": {
    titel: "Öl-Brennwertkessel / Ölbrenner: Montage, Inbetriebnahme, Wartung",
    sicherheit: "Arbeiten an Ölfeuerungen nur durch qualifizierte Fachbetriebe. Heizöl ist wassergefährdend: Arbeiten an Tank und Ölleitung nach den Vorgaben der AwSV und des Tankherstellers. Vor Arbeiten am Brenner Strom abschalten und Ölzufuhr absperren. Elektroarbeiten nur durch Elektrofachkräfte.",
    abschnitte: [
      {
        id: "montage", titel: "Montage", offen: true,
        schritte: [
          "Herstellerunterlagen bereitlegen: Installations- und Wartungsanleitung von Kessel und Brenner, Abgasbeiheft, Datenblatt der Leistungsgröße.",
          "Aufstellraum prüfen: Mindestabstände für Wartung, Verbrennungsluft (raumluftabhängig/-unabhängig), Feuerungsverordnung und Landesbauordnung. Bei Wasserschutz- oder Überschwemmungsgebieten Auflagen für den Öltank beachten.",
          "Zulässigen Brennstoff laut Datenblatt prüfen (Heizöl EL schwefelarm, Bio-Anteil, paraffinisches Heizöl/HVO). Tankinhalt und Brennstoffsorte dokumentieren.",
          "Ölleitung nach Herstellerangabe dimensionieren (Nennweite, max. Saughöhe, Saugwiderstand). Einstrangsystem mit Ölfilter und Entlüfter bevorzugen, Heberschutz/Antiheberventil nach Anlage.",
          "Abgasanlage nur mit dem freigegebenen, feuchteunempfindlichen System ausführen. Leitung mit Gefälle zum Kessel verlegen.",
          "Kondensatableitung anschließen. Ob eine Neutralisation nötig ist, hängt von Brennstoff, Leistung und örtlicher Satzung ab (Herstellerangabe und DWA-A 251).",
          "Hydraulik nach Herstellerschema (Sicherheitsgruppe, Ausdehnungsgefäß, ggf. Systemtrennung bei sauerstoffdurchlässigen Rohren)."
        ]
      },
      {
        id: "inbetriebnahme", titel: "Inbetriebnahme", offen: false,
        schritte: [
          "Anlage spülen, befüllen, entlüften. Füllwasser nach VDI 2035 und Herstellervorgabe.",
          "Ölleitung entlüften, Dichtheit von Ölleitung und Filter prüfen. Unterdruck an der Pumpe messen (Saugwiderstand innerhalb der Herstellergrenze).",
          "Brenner nach Herstelleranleitung einstellen: Düse, Pumpendruck und Luftmenge entsprechen der Kesselleistung bzw. den Leistungsstufen. Bei zwei- oder mehrstufigen Brennern jede Stufe einzeln einstellen.",
          "Siphon füllen. Abgasmessung je Stufe (CO2 bzw. O2, CO, Rußzahl, Abgastemperatur) und Vergleich mit den Sollwerten.",
          "Regelung parametrieren (Heizkurve, Warmwasser), hydraulischen Abgleich durchführen.",
          "Betreiber einweisen, Protokoll übergeben, Bezirksschornsteinfeger informieren."
        ]
      },
      {
        id: "wartung", titel: "Wartung und Prüfung", offen: false,
        schritte: [
          "Jährliche Wartung nach Herstellerplan: Brennerdüse tauschen, Ölfilter wechseln, Zündelektroden und Stauscheibe prüfen und nach Vorgabe einstellen.",
          "Wärmetauscher und Brennkammer reinigen (beim Brennwertkessel mit dem vom Hersteller vorgesehenen Werkzeug und Mittel).",
          "Kondensatweg, Siphon und ggf. Neutralisation prüfen, Granulat tauschen.",
          "Abgasmessung je Stufe und Dokumentation. Flammüberwachung (Flammfühler) prüfen.",
          "Tankanlage, Ölleitungen und Leckanzeige sichtprüfen. Prüfpflichten nach AwSV beachten."
        ]
      },
      {
        id: "fehler", titel: "Häufige Fehler", offen: false,
        schritte: [
          "Falsche Düse oder falscher Pumpendruck nach Brennertausch → Leistung passt nicht zum Kessel, Ruß oder Takten.",
          "Einstufiger Brenner zu groß gewählt → sehr häufiges Takten, hoher Verbrauch und Verschleiß.",
          "Ölleitung zu groß dimensioniert oder undicht → Luft im Öl, Flammabrisse, Störabschaltung.",
          "Siphon nicht gefüllt oder Kondensatleitung frostgefährdet.",
          "Brennstoff nicht zum Kessel passend (z. B. Bio-Anteil über Freigabe) → Störungen, Garantieverlust.",
          "Abgasmessung nur bei einer Stufe statt bei allen Stufen."
        ]
      }
    ]
  },

  "pellet": {
    titel: "Pelletkessel: Montage, Inbetriebnahme, Wartung",
    sicherheit: "Pelletlager können gefährliche Kohlenmonoxid-Konzentrationen enthalten: Lagerraum vor dem Betreten ausreichend lüften, Heizkessel vorher abschalten, nicht allein betreten. CO-Warnmelder nach Herstellerempfehlung. Heiße Oberflächen und Asche (Glutreste) beachten. Elektroarbeiten nur durch Elektrofachkräfte.",
    abschnitte: [
      {
        id: "montage", titel: "Montage", offen: true,
        schritte: [
          "Herstellerunterlagen bereitlegen: Datenblatt, Planungs- und Montageanleitung. Einbringmaße und Mindest-Türbreiten vor der Lieferung prüfen.",
          "Aufstellraum nach Feuerungsverordnung (Heizraum ab bestimmter Gesamtleistung), Mindestraumhöhe und Wartungsabstände laut Hersteller.",
          "Pelletlager planen: Größe nach Jahresbedarf, staubdichte und druckfeste Ausführung, Befüll- und Absaugstutzen geerdet, Prallschutzmatte, Belüftung nach Herstellerangabe bzw. VDI 3464.",
          "Fördersystem (Saugsystem oder Schnecke) nach Anleitung: max. Schlauchlänge und Höhenunterschied einhalten, Schläuche erden, Knicke vermeiden.",
          "Schornstein nach Kaminberechnung (DIN EN 13384) ausführen. Bei Brennwertkesseln feuchteunempfindlichen Schornstein und Kondensatableitung vorsehen. Zugbegrenzer nach Herstellervorgabe.",
          "Hydraulik nach Herstellerschema: Rücklaufanhebung (falls nicht integriert), Pufferspeicher nach Planung, Sicherheitsgruppe und thermische Ablaufsicherung soweit gefordert."
        ]
      },
      {
        id: "inbetriebnahme", titel: "Inbetriebnahme", offen: false,
        schritte: [
          "Anlage spülen, befüllen, entlüften. Füllwasser nach VDI 2035.",
          "Pelletqualität prüfen (EN ISO 17225-2 Klasse A1 bzw. ENplus A1, laut Datenblatt).",
          "Fördersystem testen: Saugzyklus bzw. Schneckenlauf, Füllstandsmeldung des Zwischenbehälters.",
          "Zündung und Verbrennung im Probelauf beobachten. Kaminzug messen und mit dem geforderten Wert vergleichen.",
          "Regelung parametrieren (Heizkurve, Puffer- und Warmwasserbetrieb, Zeitprogramme).",
          "Abnahme durch den Bezirksschornsteinfeger (Messung nach 1. BImSchV) veranlassen. Betreiber in Ascheentleerung, Lagerraum-Sicherheit und Störungsmeldungen einweisen."
        ]
      },
      {
        id: "wartung", titel: "Wartung und Prüfung", offen: false,
        schritte: [
          "Ascheentleerung nach Bedarf bzw. Herstellerangabe. Asche vollständig ausgekühlt in nicht brennbaren Behältern lagern.",
          "Wartung nach Herstellerplan: Brennraum, Wärmetauscher, Abgasweg und Gebläse reinigen, Dichtungen und Zündung prüfen.",
          "Pelletlager regelmäßig vollständig leeren und reinigen (Feinanteil entfernen), Prallschutzmatte und Sauganschlüsse prüfen.",
          "Wiederkehrende Messung durch den Schornsteinfeger nach 1. BImSchV.",
          "Fehlerspeicher und Betriebsdaten (Laufzeiten, Starts) auswerten."
        ]
      },
      {
        id: "fehler", titel: "Häufige Fehler", offen: false,
        schritte: [
          "Pelletlager ohne ausreichende Belüftung oder ohne CO-Warnhinweis → Lebensgefahr beim Betreten.",
          "Saugschläuche zu lang, geknickt oder nicht geerdet → Förderstörungen, statische Aufladung.",
          "Kessel überdimensioniert ohne Pufferspeicher → viele Starts, hohe Emissionen.",
          "Kaminzug zu hoch ohne Zugbegrenzer bzw. Zugbegrenzer bei raumluftunabhängigem Betrieb eingebaut.",
          "Schlechte Pelletqualität (hoher Feinanteil) → Verschlackung, Störungen.",
          "Brennwertkessel an nicht feuchteunempfindlichen Schornstein angeschlossen."
        ]
      }
    ]
  }
};
