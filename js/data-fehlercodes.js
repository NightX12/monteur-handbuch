/* Fehlercodes je Gerät. Nur Codes aus den genannten Herstellerunterlagen, nichts geschätzt.
   Format: { geraetId: { quelle:{titel,url}, stand, hinweis, codes:[{code,titel,ursache:[],abhilfe:[],hinweis}] } }
   Erzeugt aus den Herstellerunterlagen, Stand Dezember 2026. */
window.PV_FEHLERCODES = {
 "viessmann-vitocal-250-a-251-a10": {
  "quelle": {
   "titel": "Viessmann Serviceanleitung für die Fachkraft: Viessmann One Base, Systemkonfiguration und Diagnose für Wärmepumpen (6200041 DE 7/2024), Kapitel Störungsmeldungen",
   "url": "https://community.viessmann.de/viessmann/attachments/viessmann/customers-heatpump-hybrid/146266/1/6200041VSA00006_1.pdf"
  },
  "stand": "7/2024",
  "hinweis": "Gilt für Wärmepumpen mit Viessmann One Base (u. a. Vitocal 250-A). Welche Meldungen auftreten, hängt von der Anlage ab. Ausführliche Maßnahmen je Code stehen in der Serviceanleitung.",
  "codes": [
   {
    "code": "F.1",
    "titel": "Unterbrechung Vorlauftemperatursensor",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Sekundärkreis/Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.2",
    "titel": "Kurzschluss Vorlauftemperatursensor",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Sekundärkreis/ Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.3",
    "titel": "Unterbrechung Rücklauftemperatursensor",
    "ursache": [
     "Unterbrechung Rücklauftemperatursensor Sekundärkreis"
    ],
    "hinweis": "Verhalten der Anlage: Kein Abtauen; Keine Raumkühlung"
   },
   {
    "code": "F.4",
    "titel": "Kurzschluss Rücklauftemperatursensor",
    "ursache": [
     "Kurzschluss Rücklauftemperatursensor Sekundärkreis"
    ],
    "hinweis": "Verhalten der Anlage: Kein Abtauen; Keine Raumkühlung"
   },
   {
    "code": "F.7",
    "titel": "Unterbrechung Speichertemperatursensor",
    "ursache": [
     "Unterbrechung Speichertemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Nur Raumbeheizung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.8",
    "titel": "Kurzschluss Speichertemperatursensor",
    "ursache": [
     "Kurzschluss Speichertemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Nur Raumbeheizung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.13",
    "titel": "Unterbrechung Außentemperatursensor",
    "ursache": [
     "Unterbrechung Außentemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Zur Berechnung des Vorlauftemperatur-Sollwerts wird ein Außentemperaturwert von 0 °C verwendet."
   },
   {
    "code": "F.14",
    "titel": "Kurzschluss Außentemperatursensor",
    "ursache": [
     "Kurzschluss Außentemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Zur Berechnung des Vorlauftemperatur-Sollwerts wird ein Außentemperaturwert von 0 °C verwendet."
   },
   {
    "code": "F.33",
    "titel": "Unterbrechung Primäreintrittstemperatursensor Wärmepumpe",
    "ursache": [
     "Unterbrechung Lufteintrittstemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.34",
    "titel": "Kurzschluss Primäreintrittstemperatursensor Wärmepumpe",
    "ursache": [
     "Kurzschluss Lufteintrittstemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.74",
    "titel": "Hydraulischer Anlagendruck zu niedrig",
    "ursache": [
     "Hydraulischer Anlagendruck zu niedrig"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.75",
    "titel": "Kein Volumenstrom im Hydraulikkreis",
    "ursache": [
     "Kein Volumenstrom im Sekundärkreis",
     "Volumenstromsensor defekt",
     "Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.78",
    "titel": "Keine Kommunikation mit Bedienteil",
    "ursache": [
     "Keine Kommunikation mit Bedienteil"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe im Regelbetrieb; Keine Kommunikation zwischen Bedieneinheit HMI und Elektronikmodul HPMU"
   },
   {
    "code": "F.87",
    "titel": "Überdruck Anlage",
    "ursache": [
     "Hydraulischer Anlagendruck zu hoch"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe auf Störung"
   },
   {
    "code": "F.91",
    "titel": "Kommunikationsfehler DIO",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul DIO"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe im Regelbetrieb; Elektronikmodul DIO im Notbetrieb"
   },
   {
    "code": "F.92",
    "titel": "Kommunikationsfehler ADIO",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul ADIO"
    ],
    "hinweis": "Verhalten der Anlage: Diagnose; Wärmepumpe im Regelbetrieb; Elektronikmodul ADIO im Notbetrieb"
   },
   {
    "code": "F.100",
    "titel": "Spannungsfehler PlusBus",
    "ursache": [
     "Spannungsfehler PlusBus: < 10 V"
    ],
    "hinweis": "Verhalten der Anlage: Am PlusBus angeschlossene Elektronikmodule im Notbetrieb; Keine Kommunikation über PlusBus möglich"
   },
   {
    "code": "F.101",
    "titel": "Kurzschluss PlusBus",
    "ursache": [
     "Kurzschluss PlusBus"
    ],
    "hinweis": "Verhalten der Anlage: Am PlusBus angeschlossene Elektronikmodule im Notbetrieb; Keine Kommunikation über PlusBus möglich; Ggf. liegen weitere Störungsmeldungen vor: F.91, F."
   },
   {
    "code": "F.111",
    "titel": "Unterbrechung Flüssiggastemperatursensor Heizen",
    "ursache": [
     "Unterbrechung Flüssiggastemperatursensor Heizen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.112",
    "titel": "Kurzschluss Flüssiggastemperatursensor Heizen",
    "ursache": [
     "Kurzschluss Flüssiggastemperatursensor Heizen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.117",
    "titel": "Unterbrechung Sauggastemperatursensor Verdampfer",
    "ursache": [
     "Unterbrechung Sauggastemperatursensor Verdampfer"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.118",
    "titel": "Kurzschluss Sauggastemperatursensor Verdampfer",
    "ursache": [
     "Kurzschluss Sauggastemperatursensor Verdampfer"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.121",
    "titel": "Fehler Kommunikation Wechselrichter",
    "ursache": [
     "Keine Kommunikation zwischen Inverter und Wärmepumpenregelung"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.123",
    "titel": "Unterbrechung Flüssiggastemperatursensor Verflüssiger",
    "ursache": [
     "Unterbrechung Flüssiggastemperatursensor Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.124",
    "titel": "Kurzschluss Flüssiggastemperatursensor Verflüssiger",
    "ursache": [
     "Kurzschluss Flüssiggastemperatursensor Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.134",
    "titel": "Kommunikationsfehler Inverter",
    "ursache": [
     "Kommunikationsfehler Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Diagnose Regelbetrieb"
   },
   {
    "code": "F.147",
    "titel": "Unterbrechung Sauggastemperatursensor Verdichter",
    "ursache": [
     "Unterbrechung Sauggastemperatursensor Verdichter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.148",
    "titel": "Kurzschluss Sauggastemperatursensor Verdichter",
    "ursache": [
     "Kurzschluss Sauggastemperatursensor Verdichter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.149",
    "titel": "Unterbrechung Flüssiggastemperatursensor Kühlen",
    "ursache": [
     "Unterbrechung Flüssiggastemperatursensor Kühlen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis im Regelbetrieb mit Ersatzwerten"
   },
   {
    "code": "F.150",
    "titel": "Kurzschluss Flüssiggastemperatursensor Kühlen",
    "ursache": [
     "Kurzschluss Flüssiggastemperatursensor Kühlen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis im Notbetrieb mit Ersatzwerten"
   },
   {
    "code": "F.151",
    "titel": "Unterbrechung Heißgastemperatursensor",
    "ursache": [
     "Unterbrechung Heißgastemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.152",
    "titel": "Kurzschluss Heißgastemperatursensor",
    "ursache": [
     "Kurzschluss Heißgastemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.155",
    "titel": "Fehler Elektronisches Expansionsventil 1",
    "ursache": [
     "Vorübergehende Abweichung der Stellung des elektronischen Expansionsventils 1"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb"
   },
   {
    "code": "F.156",
    "titel": "Fehler Elektronisches Expansionsventil 2",
    "ursache": [
     "Vorübergehende Abweichung der Stellung des elektronischen Expansionsventils 2"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb"
   },
   {
    "code": "F.160",
    "titel": "Kommunikationsstörung CAN-BUS",
    "ursache": [
     "Kommunikationsstörung CAN-BUS"
    ],
    "hinweis": "Verhalten der Anlage: Anzeige an Bedieneinheit HMI: „Verbindungsfehler“. Keine Kommunikation zwischen Bedieneinheit HMI und Elektronikmodul HPMU."
   },
   {
    "code": "F.425",
    "titel": "Zeitsynchronisierung fehlgeschlagen",
    "ursache": [
     "Zeitsynchronisierung nicht möglich, da Batteriespannung im Elektronikmodul HPMU zu niedrig"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe im Regelbetrieb; Keine Berechnung der Energiebilanz"
   },
   {
    "code": "F.430",
    "titel": "Kommunikationsfehler Gateway",
    "ursache": [
     "Kommunikationsfehler Gateway (WAGO KNX/TP)"
    ],
    "hinweis": "Verhalten der Anlage: Betrieb mit internen Sollwertvorgaben der Wärmepumpenregelung"
   },
   {
    "code": "F.431",
    "titel": "Kommunikationsfehler KNX",
    "ursache": [
     "Interner Fehler am Gateway (WAGO KNX/TP)"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kommunikation mit Gebäudeleittechnik-System"
   },
   {
    "code": "F.454",
    "titel": "Falsche Softwareversion",
    "ursache": [
     "Falsche Softwareversion für die Elektronikmodule und/oder den Kältekreisregler"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis wird verriegelt."
   },
   {
    "code": "F.472",
    "titel": "Kommunikation Energiezähler unterbrochen",
    "ursache": [
     "Kommunikation Energiezähler unterbrochen"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb ohne Energiezähler"
   },
   {
    "code": "F.519",
    "titel": "Kommunikationsfehler BACnet",
    "ursache": [
     "Interner Fehler am Gateway (BACnet/IP)"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kommunikation mit Gebäudeleittechnik-System"
   },
   {
    "code": "F.520",
    "titel": "Kommunikationsfehler Modbus",
    "ursache": [
     "Kommunikationsfehler zwischen Kältekreisregler VCMU und Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.544",
    "titel": "Unterbrechung Vorlauftemperatursensor HK 2",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Heiz-/Kühlkreis 2 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.545",
    "titel": "Kurzschluss Vorlauftemperatursensor HK 2",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Heiz-/Kühlkreis 2 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.546",
    "titel": "Unterbrechung Vorlauftemperatursensor HK 3",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor HK 3"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.547",
    "titel": "Kurzschluss Vorlauftemperatursensor HK 3",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Heiz-/Kühlkreis 3 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.548",
    "titel": "Unterbrechung Vorlauftemperatursensor HK 4",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Heiz-/Kühlkreis 4 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.549",
    "titel": "Kurzschluss Vorlauftemperatursensor HK 4",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Heiz-/Kühlkreis 4 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.578",
    "titel": "Unterbrechung Raumtemperatursensor Funk-Fernbedienung",
    "ursache": [
     "Unterbrechung des Raumtemperatursensors der Funk-Fernbedienung für Heiz-/Kühlkreis 2"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb ohne Raumtemperatur-Einfluss"
   },
   {
    "code": "F.616",
    "titel": "Inkompatible Softwareversion im Steuergeräteverbund erkannt",
    "ursache": [
     "Softwareversionen der Elektronikmodule HPMU und VCMU sind nicht kompatibel."
    ],
    "hinweis": "Verhalten der Anlage: Außeneinheit wird nicht angefordert."
   },
   {
    "code": "F.685",
    "titel": "Kommunikationsfehler Elektronikmodul HPMU",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul HPMU"
    ],
    "hinweis": "Verhalten der Anlage: Funktion der angeschlossenen Komponenten im Notbetrieb; Frostschutzfunktion aktiv"
   },
   {
    "code": "F.686",
    "titel": "Kommunikationsfehler Kältekreisregler",
    "ursache": [
     "Kommunikationsfehler Kältekreisregler VCMU"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.687",
    "titel": "Kommunikationsfehler EHCU",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul EHCU"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet.; Keine Funktion der angeschlossenen Komponenten"
   },
   {
    "code": "F.744",
    "titel": "Bedienteil ist nicht kompatibel",
    "ursache": [
     "Bedienteil ist nicht kompatibel"
    ],
    "hinweis": "Verhalten der Anlage: Keine oder eingeschränkte Funktion der Bedieneinheit HMI"
   },
   {
    "code": "F.745",
    "titel": "Inkompatible Systemkonfiguration",
    "ursache": [
     "Nicht kompatible Systemkonfiguration"
    ],
    "hinweis": "Verhalten der Anlage: Keine Funktion der Wärmepumpe"
   },
   {
    "code": "F.747",
    "titel": "Interner Fehler der Bedieneinheit",
    "ursache": [
     "Interner Fehler der Bedieneinheit"
    ],
    "hinweis": "Verhalten der Anlage: Bedienung der Wärmepumpe über die Bedieneinheit HMI ist nicht möglich."
   },
   {
    "code": "F.748",
    "titel": "Fehler Touchbedienfeld des Bedienteils",
    "ursache": [
     "Fehler Touchbedienfeld des Bedienteils"
    ],
    "hinweis": "Verhalten der Anlage: Keine oder eingeschränkte Funktion der Bedieneinheit HMI"
   },
   {
    "code": "F.749",
    "titel": "Firmwarestände der Steuergeräte zueinander inkompatibel",
    "ursache": [
     "Softwareversionen der Elektronikmodule und des Kältekreisreglers sind nicht kompatibel."
    ],
    "hinweis": "Verhalten der Anlage: Keine Funktion der Wärmepumpe"
   },
   {
    "code": "F.764",
    "titel": "Weiterer CAN-BUS-Teilnehmer meldet eine Störung",
    "ursache": [
     "Weiterer CAN-BUS-Teilnehmer meldet eine Störung"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpenkaskade: Heiz-/Kühlleistung und/oder Warmwasserleistung beeinträchtigt; Systemverbund: Verhalten der Wärmepumpe im Systemverbund abhängig von weiteren anliegenden Meldungen"
   },
   {
    "code": "F.765",
    "titel": "Kommunikationsfehler zu weiterem CAN-BUS-Teilnehmer",
    "ursache": [
     "Kommunikationsfehler zu weiterem CAN-BUS-Teilnehmer"
    ],
    "hinweis": "Verhalten der Anlage: Heiz-/Kühlleistung und/oder Warmwasserleistung beeinträchtigt; Keine Wohnungslüftung; Keine Nutzung des Eigenstroms über Stromspeicher Folgende CAN-BUS-Anschlüsse prüfen:; Anschluss X8.1 bis X8.3 an Stecker 91 am Elektronikmodul HPMU; Wandhängende Inneneinheit: Anschluss an Geräteunterseite, 6-polige Anschlussbuchse links, Klemmen 1.CAN L bis 3.CAN H Bodenstehende Inneneinheit: Anschluss an Lüsterklemmen für BUS-Verbindungen, Klemmen 91.CAN L bis 91.CAN H; Anschluss an den weiteren CAN-BUS-Teilnehmern prüfen."
   },
   {
    "code": "F.770",
    "titel": "Unterbrechung Vorlauftemperatursensor Sekundärkreis",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Sekundärkreis nach Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.771",
    "titel": "Kurzschluss Vorlauftemperatursensor Sekundärkreis",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Sekundärkreis nach Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.772",
    "titel": "Unterbrechung Verdichterölsumpftemperatursensor",
    "ursache": [
     "Unterbrechung Ölsumpftemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis nur bei Außentemperaturen > 5 °C in Betrieb"
   },
   {
    "code": "F.773",
    "titel": "Kurzschluss Verdichterölsumpftemperatursensor",
    "ursache": [
     "Kurzschluss Ölsumpftemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis nur bei Außentemperaturen > 5 °C in Betrieb"
   },
   {
    "code": "F.788",
    "titel": "Unterbrechung 4/3-Wege-Ventil",
    "ursache": [
     "Störung Ansteuerung und/oder elektrische Versorgung 4/3-Wege-Ventil"
    ],
    "hinweis": "Verhalten der Anlage: Keine Raumbeheizung/-kühlung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.790",
    "titel": "Mechanischer Defekt 4/3-Wege-Ventil",
    "ursache": [
     "Mechanischer Defekt am 4/3-Wege-Ventil, z. B. Ventil- 2. Spannung U zwischen X1.2 und X1.4 am Elektronikfinger beschädigt oder Bruch im Führungsschaft"
    ],
    "hinweis": "Verhalten der Anlage: Keine Raumbeheizung/-kühlung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.791",
    "titel": "Ausfall Heizwasser-Durchlauferhitzer Phase 1",
    "ursache": [
     "Spannungsversorgung für Phase 1 des Heizwasser-Durchlauferhitzers nicht vorhanden"
    ],
    "hinweis": "Verhalten der Anlage: Phase 1 des Heizwasser-Durchlauferhitzers nicht verfügbar"
   },
   {
    "code": "F.792",
    "titel": "Ausfall Heizwasser-Durchlauferhitzer Phase 2",
    "ursache": [
     "Spannungsversorgung für Phase 2 des Heizwasser-Durchlauferhitzers nicht vorhanden"
    ],
    "hinweis": "Verhalten der Anlage: Phase 2 des Heizwasser-Durchlauferhitzers nicht verfügbar"
   },
   {
    "code": "F.793",
    "titel": "Ausfall Heizwasser-Durchlauferhitzer Phase 3",
    "ursache": [
     "Spannungsversorgung für Phase 3 des Heizwasser-Durchlauferhitzers nicht vorhanden"
    ],
    "hinweis": "Verhalten der Anlage: Phase 3 des Heizwasser-Durchlauferhitzers nicht verfügbar"
   },
   {
    "code": "F.797",
    "titel": "Mechanischer Defekt Umwälzpumpe Heizkreis 1",
    "ursache": [
     "Mechanischer Defekt an Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1, z. B. Laufrad blockiert"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1 ist aus.; Keine Raumbeheizung Heiz-/Kühlkreis 1; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.798",
    "titel": "Mechanischer Defekt Umwälzpumpe Heizkreis 2",
    "ursache": [
     "Mechanischer Defekt Umwälzpumpe Heizkreis 2"
    ],
    "hinweis": "Verhalten der Anlage: Heizkreispumpe Heiz-/Kühlkreis 2 ist aus. Keine Raumbeheizung Heiz-/Kühlkreis 2"
   },
   {
    "code": "F.799",
    "titel": "Elektrischer Fehler Umwälzpumpe Heizkreis 1",
    "ursache": [
     "Elektrischer Defekt an Sekundärpumpe/Heizkreis- pumpe Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1 ist aus. Statusanzeige an Umwälzpumpe, LED leuchtet rot.; Keine Raumbeheizung Heiz-/Kühlkreis 1; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.800",
    "titel": "Elektrischer Fehler Umwälzpumpe Heizkreis 2",
    "ursache": [
     "Elektrischer Defekt an Heizkreispumpe Heiz-/Kühlkreis 2"
    ],
    "hinweis": "Verhalten der Anlage: Heizkreispumpe Heiz-/Kühlkreis 2 ist aus. Statusanzeige an Umwälzpumpe, LED leuchtet rot. Keine Raumbeheizung Heiz-/Kühlkreis 2"
   },
   {
    "code": "F.801",
    "titel": "Fehlfunktion Ventil Kältekreisumkehr",
    "ursache": [
     "Fehlfunktion Ventil Kältekreisumkehr"
    ],
    "hinweis": "Verhalten der Anlage: Störung Außeneinheit, keine Kältekreisumkehr"
   },
   {
    "code": "F.808",
    "titel": "Fehler unterer Ventilator",
    "ursache": [
     "Unterer Ventilator läuft nicht, Außeneinheit ggf. an ungünstigem Ort aufgestellt."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.812",
    "titel": "Fehler oberer Ventilator",
    "ursache": [
     "Oberer Ventilator läuft nicht."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.819",
    "titel": "Unterbrechung Expansionsventil 1",
    "ursache": [
     "Unterbrechung elektronisches Expansionsventil 1"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.820",
    "titel": "Unterbrechung Expansionsventil 2",
    "ursache": [
     "Unterbrechung elektronisches Expansionsventil 2"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.823",
    "titel": "Kurzschluss Expansionsventil 1",
    "ursache": [
     "Kurzschluss elektronisches Expansionsventil 1"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.824",
    "titel": "Kurzschluss Expansionsventil 2",
    "ursache": [
     "Kurzschluss elektronisches Expansionsventil 2"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.830",
    "titel": "Fehler Stromsensor Inverter",
    "ursache": [
     "Fehler Stromsensor Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.831",
    "titel": "Fehler Stromsensor Leistungsfaktor-Korrekturfilter (PFC) Inverter",
    "ursache": [
     "Störung Stromsensor Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.832",
    "titel": "Invertertemperatursensor (IPM) defekt",
    "ursache": [
     "Invertertemperatursensor (IPM) defekt"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.833",
    "titel": "Fehler Temperatursensor Leistungsfaktor-Korrekturfilter (PFC) Inverter",
    "ursache": [
     "Fehler Temperatursensor Leistungsfaktor-Korrekturfilter (PFC) Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.834",
    "titel": "Inverter netzseitiger Phasenfehler",
    "ursache": [
     "Spannungsversorgung am Inverter fehlerhaft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.835",
    "titel": "Inverter Parametrierung fehlerhaft",
    "ursache": [
     "Falscher Verdichter eingebaut"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.836",
    "titel": "Laststrom Inverter zu hoch (Überstrom)",
    "ursache": [
     "Laststrom Inverter zu hoch (Überstrom):",
     "Kurzschluss zwischen den Phasen",
     "Blockierter Rotor des Verdichters"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.837",
    "titel": "Inverter elektrischer Phasenanschluss an Verdichter fehlerhaft",
    "ursache": [
     "Spannungsversorgung am Inverter fehlerhaft, 1 oder mehrere Phasen der Netzanschlussleitung nicht angeschlossen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.838",
    "titel": "Inverter Ansteuerung fehlerhaft",
    "ursache": [
     "Ansteuerung Inverter fehlerhaft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.839",
    "titel": "Verdichter blockiert",
    "ursache": [
     "Verdichter läuft nicht an."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.840",
    "titel": "Inverter Phasenströme an Verdichter unsymmetrisch",
    "ursache": [
     "Schwankende Leistungsaufnahme Verdichter, Differenz der min und max Phasenströme > 4 A Ggf. Verdichtergeräusche"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich, Verdichter nicht verfügbar"
   },
   {
    "code": "F.841",
    "titel": "Verdichterdrehmoment zu hoch",
    "ursache": [
     "Anzugsdrehmoment Verdichter zu hoch",
     "Zu hohe Leistungsaufnahme Verdichter"
    ],
    "hinweis": "Verhalten der Anlage: Verdichter läuft ungleichmäßig."
   },
   {
    "code": "F.842",
    "titel": "Kurzschluss Inverter internes Leistungsmodul",
    "ursache": [
     "Kurzschluss Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich, Verdichter nicht verfügbar"
   },
   {
    "code": "F.843",
    "titel": "Inverter Überstromabschaltung Leistungsfaktor-Korrekturfilter (PFC)",
    "ursache": [
     "Spannung am Inverter zu hoch"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.844",
    "titel": "Inverter Fehler interne Referenzspannung",
    "ursache": [
     "Interner Fehler Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Anforderung der Wärmepumpe nicht möglich; Verdichter aus"
   },
   {
    "code": "F.845",
    "titel": "Inverter Parametrierung fehlerhaft",
    "ursache": [
     "Falscher Inverter eingebaut oder Inverter falsch konfiguriert"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.846",
    "titel": "Inverter Verdichterdrehfeld gegenläufig",
    "ursache": [
     "Inverter Verdichterdrehfeld gegenläufig"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.847",
    "titel": "Stromsensor Inverter erkennt gleichbleibenden Verdichterstrom",
    "ursache": [
     "Stromsensor Inverter erkennt gleichbleibenden Verdichterstrom."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden. Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.864",
    "titel": "Abtauen nicht erfolgreich beendet",
    "ursache": [
     "Abtauvorgang 9-mal abgebrochen"
    ],
    "hinweis": "Verhalten der Anlage: Kein Abtauen; Verdichter kann nicht eingeschaltet werden."
   },
   {
    "code": "F.865",
    "titel": "Kältekreis Hochdruckabschaltung",
    "ursache": [
     "Hochdruckstörung:",
     "Luft im Sekundärkreis",
     "Sekundärkreis oder integrierter Heiz-/Kühlkreis"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.866",
    "titel": "Kältekreis Niederdruckabschaltung",
    "ursache": [
     "Niederdruckstörung:",
     "Kältemittel fehlt.",
     "Verdampfer verschmutzt",
     "Ventilator blockiert oder defekt"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.875",
    "titel": "Kommunikationsfehler zu verbundenem Hauptgerät",
    "ursache": [
     "Kommunikationsfehler zur (Führungs-)Wärmepumpe (Hauptgerät)"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.876",
    "titel": "Unterbrechung Kombisensor Volumenstrom/Temperatur",
    "ursache": [
     "Unterbrechung Volumenstromsensor"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe aus"
   },
   {
    "code": "F.881",
    "titel": "Sicherheitsabschaltung Kältekreis",
    "ursache": [
     "Typen bis ...A13: Sicherheitsabschaltung Kältekreis"
    ],
    "hinweis": "Verhalten der Anlage: Typen bis ...A13: Kältekreis geht nicht in Betrieb.; Typen ...A16 bis ...A19: Kältekreis verriegelt, entriegeln nicht möglich."
   },
   {
    "code": "F.909",
    "titel": "Keine Informationen zum Viessmann Energiemanagement (HEMS)",
    "ursache": [
     "Fehlende Konfiguration für Energiezähler bei Inbetriebnahme"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.910",
    "titel": "Mehrere Hauptgeräte erkannt",
    "ursache": [
     "Zusätzlich zur (Führungs-)Wärmepumpe (Hauptgerät) wurde ein weiteres Viessmann Gerät als Hauptgerät konfiguriert."
    ],
    "hinweis": "Verhalten der Anlage: Mehrere Hauptgeräte im CAN-BUS-System erkannt"
   },
   {
    "code": "F.912",
    "titel": "Inverter Innenraumtemperatursensor fehlerhaft",
    "ursache": [
     "Störung Innenraumtemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.923",
    "titel": "Daten Energiezähler 1 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.924",
    "titel": "Daten Energiezähler 2 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.925",
    "titel": "Daten Energiezähler 3 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.926",
    "titel": "Daten Energiezähler 4 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.927",
    "titel": "Daten Energiezähler 5 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.928",
    "titel": "Daten Energiezähler 6 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.929",
    "titel": "Daten Energiezähler 7 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 7 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.930",
    "titel": "Daten Energiezähler 8 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 8 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.931",
    "titel": "Daten Energiezähler 9 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 9 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.932",
    "titel": "Daten Energiezähler 10 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 10 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.933",
    "titel": "Daten Energiezähler 11 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 11 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.934",
    "titel": "Daten Energiezähler 12 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 12 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.935",
    "titel": "Daten Energiezähler 13 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 13 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.936",
    "titel": "Daten Energiezähler 14 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 14 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.937",
    "titel": "Daten Energiezähler 15 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 15 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.938",
    "titel": "Daten Wechselrichter 1 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 1 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.939",
    "titel": "Daten Wechselrichter 2 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 2 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.940",
    "titel": "Daten Wechselrichter 3 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 3 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.941",
    "titel": "Daten Wechselrichter 4 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 4 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.942",
    "titel": "Daten Wechselrichter 5 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 5 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.943",
    "titel": "Daten Wechselrichter 6 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 6 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.944",
    "titel": "Daten Verbraucher 1 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.945",
    "titel": "Daten Verbraucher 2 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.946",
    "titel": "Daten Verbraucher 3 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.947",
    "titel": "Daten Verbraucher 4 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.948",
    "titel": "Daten Verbraucher 5 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.949",
    "titel": "Daten Verbraucher 6 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.950",
    "titel": "Daten Verbraucher 7 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 7 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.951",
    "titel": "Daten Verbraucher 8 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 8 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.952",
    "titel": "Daten Verbraucher 9 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 9 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.953",
    "titel": "Daten Verbraucher 10 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 10 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.954",
    "titel": "Daten Verbraucher 11 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 11 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.955",
    "titel": "Daten Verbraucher 12 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 12 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.956",
    "titel": "Daten Verbraucher 13 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 13 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.957",
    "titel": "Daten Verbraucher 14 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 14 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.958",
    "titel": "Daten Verbraucher 15 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 15 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.959",
    "titel": "Daten Erzeuger 1 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.960",
    "titel": "Daten Erzeuger 2 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.961",
    "titel": "Daten Erzeuger 3 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.962",
    "titel": "Daten Erzeuger 4 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.963",
    "titel": "Daten Erzeuger 5 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.964",
    "titel": "Daten Erzeuger 6 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar Mögliche Erzeuger:; Photovoltaikanlage mit CAN-BUS-Verbindung zum Energiezähler; Photovoltaikanlage mit CAN-BUS-Verbindung zu Vitocharge VX3; Photovoltaikanlage mit Verbindung über Solar-Log Base Vi Gateway"
   },
   {
    "code": "F.965",
    "titel": "Daten Batteriemodul 1 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.966",
    "titel": "Daten Batteriemodul 2 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.967",
    "titel": "Daten Batteriemodul 3 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.968",
    "titel": "Daten Batteriemodul 4 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.969",
    "titel": "Daten Batteriemodul 5 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.970",
    "titel": "Daten Batteriemodul 6 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.983",
    "titel": "Inverter EEPROM fehlerhaft",
    "ursache": [
     "Interne Störung Inverter, Fehler EEPROM"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.984",
    "titel": "Mehrfacher elektrischer Fehler Ansteuerung elektronisches Expansionsventil 1",
    "ursache": [
     "Störung Ansteuerung elektronisches Expansionsventil 1:",
     "Stator des Expansionsventils 1 defekt",
     "Expansionsventil 1 in Stellung „Offen“ blockiert",
     "Expansionsventil 1 verstopft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.985",
    "titel": "Mehrfacher elektrischer Fehler Ansteuerung elektronisches Expansionsventil 2",
    "ursache": [
     "Störung Ansteuerung elektronisches Expansionsventil 2:",
     "Stator des Expansionsventils 2 defekt",
     "Expansionsventil 2 in Stellung „Offen“ blockiert",
     "Expansionsventil 2 verstopft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.990",
    "titel": "Kurzschluss Temperatursensor hydraulische Weiche",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor hydraulische Weiche"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärkreis im ungeregelten Betrieb"
   },
   {
    "code": "F.991",
    "titel": "Unterbrechung Temperatursensor hydraulische Weiche",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor hydraulische Weiche"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärkreis im ungeregelten Betrieb"
   },
   {
    "code": "F.992",
    "titel": "Kurzschluss Temperatursensor Heiz-/Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor Heiz-/Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung/Kühlung des externen Heiz-/Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.993",
    "titel": "Unterbrechung Temperatursensor Heiz-/Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor Heiz-/Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung/Kühlung des externen Heiz-/Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.994",
    "titel": "Kurzschluss Temperatursensor Heizwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor Heizwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung des externen Heizwasser-Pufferspeichers"
   },
   {
    "code": "F.995",
    "titel": "Unterbrechung Temperatursensor Heizwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor Heizwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung des externen Heizwasser-Pufferspeichers"
   },
   {
    "code": "F.996",
    "titel": "Kurzschluss Temperatursensor Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kühlung des externen Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.997",
    "titel": "Unterbrechung Temperatursensor Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kühlung des externen Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.998",
    "titel": "Kommunikationsfehler Kältekreisregler zu EHCU/Volumenstromsignal",
    "ursache": [
     "Signalstörung Volumenstromsensor",
     "Keine Kommunikation zwischen Elektronikmo-"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.1006",
    "titel": "Startzähler Wärmepumpe überschritten",
    "ursache": [
     "Max. Anzahl für folgende Ereignisse überschritten:",
     "Heizbetrieb:"
    ],
    "hinweis": "Verhalten der Anlage: Anlage verriegelt"
   },
   {
    "code": "F.1007",
    "titel": "Wärmepumpe verriegelt",
    "ursache": [
     "Wärmepumpe verriegelt"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis verriegelt ! Austretendes Kältemittel führt zu Umweltschäden. Kältekreis nicht mehrmals in kurzen Abständen entriegeln."
   },
   {
    "code": "F.1008",
    "titel": "Anzahl unterstützter Geräte an Hauptsteuergerät überschritten",
    "ursache": [
     "Anzahl unterstützter Geräte an Hauptsteuergerät überschritten"
    ],
    "hinweis": "Verhalten der Anlage: Der zuletzt angeschlossene weitere CAN-BUS-Teilnehmer wird nicht erkannt von der (Führungs-)Wärmepumpe (Hauptgerät)."
   },
   {
    "code": "F.1009",
    "titel": "Fehler elektrische Verdichterheizung Wärmepumpe",
    "ursache": [
     "Störung Ölsumpfheizung"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1010",
    "titel": "Störung Wasserdrucksensor",
    "ursache": [
     "Störung Wasserdrucksensor (Heizwasser)"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1011",
    "titel": "Störung Hochdrucksensor Kältekreis",
    "ursache": [
     "Störung Hochdrucksensor",
     "Weitere Meldungen: A.82, A.93"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1012",
    "titel": "Störung Niederdrucksensor Kältekreis",
    "ursache": [
     "Störung Niederdrucksensor",
     "Weitere Meldungen: A.82, A.94"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1034",
    "titel": "Kommunikationsstörung externer CAN-BUS",
    "ursache": [
     "Kurzschluss externer CAN-BUS",
     "Anschlüsse 91.CAN L/91.CAN H vertauscht"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Regelbetrieb"
   },
   {
    "code": "F.1035",
    "titel": "Kommunikationsstörung interner CAN-BUS",
    "ursache": [
     "Kurzschluss interner CAN-BUS",
     "Anschlüsse 72.CAN L/72.CAN H vertauscht"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Regelbetrieb"
   },
   {
    "code": "F.1045",
    "titel": "Fehler externer Wärme-/Kälteerzeuger 1",
    "ursache": [
     "Störung externer Wärmeerzeuger"
    ],
    "hinweis": "Verhalten der Anlage: Externer Wärmeerzeuger nicht betriebsbereit"
   },
   {
    "code": "F.1049",
    "titel": "Fehlfunktion externes 3/2-Wege-Mischventil Bivalenzbetrieb",
    "ursache": [
     "Fehlfunktion externes 3/2-Wege-Mischventil Bivalenzbetrieb"
    ],
    "hinweis": "Verhalten der Anlage: Externer Wärmeerzeuger nicht betriebsbereit Weitere Meldung: A.109, falls innerhalb von 60 min der Vorlauftemperatur-Sollwert nicht erreicht wird."
   },
   {
    "code": "F.1050",
    "titel": "Kurzschluss Temperatursensor externer Wärme-/Kälteerzeuger 1",
    "ursache": [
     "Kurzschluss Kesseltemperatursensor externer Wärmeerzeuger"
    ],
    "hinweis": "Verhalten der Anlage: Ungeregelter Betrieb des externen Wärmeerzeugers"
   },
   {
    "code": "F.1051",
    "titel": "Unterbrechung Temperatursensor externer Wärme-/Kälteerzeuger 1",
    "ursache": [
     "Unterbrechung Kesseltemperatursensor externer Wärmeerzeuger"
    ],
    "hinweis": "Verhalten der Anlage: Ungeregelter Betrieb des externen Wärmeerzeugers"
   },
   {
    "code": "F.1054",
    "titel": "Maximaltemperatur externer Wärme-/Kälteerzeuger 1 überschritten",
    "ursache": [
     "Max. Kesselwassertemperatur des externen Wärmeerzeugers überschritten"
    ],
    "hinweis": "Verhalten der Anlage: Externer Wärmeerzeuger nicht betriebsbereit Weitere Meldung: A.110"
   },
   {
    "code": "F.1056",
    "titel": "Defektes Relais Inverter Zwischenkreis",
    "ursache": [
     "Relais Inverter defekt"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe aus"
   },
   {
    "code": "F.1057",
    "titel": "Störung Hochdrucksensor Kältekreis",
    "ursache": [
     "Störung Hochdrucksensor"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe aus"
   },
   {
    "code": "F.1074",
    "titel": "Druckdifferenz zu gering für Kältekreisumkehr",
    "ursache": [
     "Unzulässige Druckschwankungen im Kältekreis Weitere Meldung: I.129, 3-mal"
    ]
   },
   {
    "code": "F.1076",
    "titel": "Verdichterstartzähler mit zu niedriger Öltemperatur überschritten",
    "ursache": [
     "Thermische Überlastung des Verdichters:",
     "Druck im Kältekreis zu gering",
     "Viskosität des Verdichteröls zu gering"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis verriegelt"
   },
   {
    "code": "F.1077",
    "titel": "Wiederholte Verdichter Mindestlaufzeit Verletzung",
    "ursache": [
     "Mindestlaufzeit des Verdichters wurde nicht erreicht."
    ],
    "hinweis": "Verhalten der Anlage: Wiederholter Abbruch des Verdichterstarts Kältekreis verriegelt"
   },
   {
    "code": "F.1078",
    "titel": "Wiederholt zu geringer Volumenstrom bei Verdichteranlauf",
    "ursache": [
     "Sekundärseitiger Mindestvolumenstrom in der Außeneinheit nicht erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis verriegelt"
   },
   {
    "code": "F.1080",
    "titel": "Verdampfertemperatur zu niedrig",
    "ursache": [
     "Verdampfertemperatur zu niedrig"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1105",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 1 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 1 nicht verfügbar"
   },
   {
    "code": "F.1106",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 2 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 2 nicht verfügbar"
   },
   {
    "code": "F.1107",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 3 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 3 nicht verfügbar"
   },
   {
    "code": "F.1108",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 4 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 4 nicht verfügbar"
   },
   {
    "code": "F.1129",
    "titel": "Störung am Wechselrichter",
    "ursache": [
     "Störung am Wechselrichter eines anderen Herstellers"
    ],
    "hinweis": "Verhalten der Anlage: Inverter schützt angeschlossene Komponenten durch Regelung der Stromzufuhr (abgesicherter Betrieb)."
   },
   {
    "code": "F.1130",
    "titel": "Keine Verbindung zum Datenlogger",
    "ursache": [
     "Keine Verbindung des Viessmann Energiemanagements (HEMS) zum Datenlogger (anderer Hersteller, z. B. Solar-Log)"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkte Funktion des Viessmann Energiemanagements (HEMS); Inverter schützt angeschlossene Komponenten durch Regelung der Stromzufuhr (abgesicherter Betrieb)."
   },
   {
    "code": "F.1131",
    "titel": "Netzwerkstörung (LAN)",
    "ursache": [
     "Netzwerkstörung (LAN) Keine Verbindung des Viessmann Energiemanagements (HEMS) zum externen Photovoltaik-Gateway, z. B. Solar-Log Base Vi Gateway"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkte Funktion des Viessmann Energiemanagements (HEMS); Inverter schützt angeschlossene Komponenten durch Regelung der Stromzufuhr (abgesicherter Betrieb)."
   },
   {
    "code": "F.1132",
    "titel": "Spitzenleistung des Wechselrichters zu gering",
    "ursache": [
     "Spitzenleistung des Wechselrichters zu gering"
    ],
    "hinweis": "Verhalten der Anlage: Die Optimierungsfunktionen des Viessmann Energiemanagements (HEMS) sind deaktiviert, aber für Vitocharge VX3 konfiguriert."
   },
   {
    "code": "F.1140",
    "titel": "Führungs-Wärmepumpe aus",
    "ursache": [
     "Keine Netzspannung",
     "Führungs-Wärmepumpe (Hauptgerät) ist ausge-"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.1172",
    "titel": "Inverter unsymmetrische Verdichterströme detektiert",
    "ursache": [
     "Phasen des Verdichters ungleichmäßig belastet"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1173",
    "titel": "Maximale Anzahl der Inverter Sicherheitsabschaltungen Interlock Eingang 1 erreicht",
    "ursache": [
     "Max. zulässige Anzahl der Abschaltvorgänge durch Hochdruckwächter PSH erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter aus"
   },
   {
    "code": "F.1174",
    "titel": "Erzwungene Sicherheitsabschaltung Verdichter - Interlock Eingang 2 aktiv",
    "ursache": [
     "Max. zulässige Anzahl der Abschaltvorgänge durch Sicherheitsschaltkreis des Inverters erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1175",
    "titel": "Maximale Anzahl der Inverter Sicherheitsabschaltungen Interlock Eingang 2 erreicht",
    "ursache": [
     "Max. zulässige Anzahl der Abschaltvorgänge durch Schutztemperaturbegrenzer erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1179",
    "titel": "Interne Sicherheitsabschaltung Inverter durch netzseitigen Phasenfehler",
    "ursache": [
     "Ausfall einer Phase für Spannung im Zwischenkreis Inverter, starker Anstieg dieser Spannung"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1180",
    "titel": "Inverter sicherheitsrelevanter interner Erdungsfehler",
    "ursache": [
     "Erdungsfehler",
     "Messfehler im Schaltkreis Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1181",
    "titel": "Sicherheitsabschaltung Verdichter durch überlagerten Gleichstrom",
    "ursache": [
     "Max. Strommittelwert länger als 10 s um 10 % des Nennstroms überschritten"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1182",
    "titel": "Sicherheitsabschaltung thermischer Überlastschutz Verdichter",
    "ursache": [
     "Überhitzung Verdichter, obwohl Verdichtermotor nicht blockiert"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar; Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1184",
    "titel": "Fehler Netzspannungsmessung Inverter",
    "ursache": [
     "Messfehler Wechselspannung im Schaltkreis Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1186",
    "titel": "Offsetfehler Stromsensor Inverter",
    "ursache": [
     "Interner Inverterfehler"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1187",
    "titel": "Fehler Stromsensor Inverter außerhalb des gültigen Bereichs",
    "ursache": [
     "Stromwert des Inverters liegt außerhalb des zulässigen Messbereichs."
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1191",
    "titel": "Fehler Sensor Interlock Eingang 1",
    "ursache": [
     "Interner Fehler im Sicherheitsschaltkreis Inverter",
     "Fehlerhafter Anschluss am Eingang für den Sicher-"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1192",
    "titel": "Fehler Sensor Interlock Eingang 2",
    "ursache": [
     "Interner Fehler im Sicherheitsschaltkreis Inverter",
     "Fehlerhafter Anschluss am Eingang für den Sicher-"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter ausgeschaltet"
   },
   {
    "code": "F.1194",
    "titel": "Inverter Überstrom internes Leistungsmodul",
    "ursache": [
     "Max. zulässiger Laststrom Inverter wurde überschritten."
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1195",
    "titel": "Fehler Überlast Inverter",
    "ursache": [
     "Erhöhte Stromaufnahme des Inverters über die max. zulässige Dauer"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1196",
    "titel": "Fehler Analog/Digital-Umsetzer Inverter",
    "ursache": [
     "Fehler im Mikrocontroller des Inverters"
    ],
    "hinweis": "Verhalten der Anlage: Inverter schützt Verdichter durch Regelung der Stromzufuhr (abgesicherter Betrieb).; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1216",
    "titel": "Kommunikationsverlust zur Führungs-Wärmepumpe",
    "ursache": [
     "Keine Netzspannung",
     "Führungs-Wärmepumpe ist ausgeschaltet.",
     "Führungs-Wärmepumpe wurde nicht korrekt in"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.1217",
    "titel": "Kommunikationsverlust zur Folge-Wärmepumpe",
    "ursache": [
     "Keine Netzspannung",
     "Folge-Wärmepumpe ist ausgeschaltet.",
     "Folge-Wärmepumpe wurde nicht korrekt in Betrieb"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.1254",
    "titel": "Sicherheitsabschaltung thermischer Überlastschutz Verdichter bei mehrfachem Anlau-",
    "ursache": [
     "Thermische Überlastung Verdichter nach mehrfachem Anlaufen"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter ausgeschaltet"
   },
   {
    "code": "F.1259",
    "titel": "Modbus Kommunikationsstörung Kältekreisregler (VCMU) zu Inverter",
    "ursache": [
     "Keine Kommunikation zwischen Inverter und Wärmepumpenregelung"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   }
  ]
 },
 "samsung-ehs-mono-r290-8kw": {
  "quelle": {
   "titel": "Samsung EHS Mono for Europe (R-290) Installer Reference Guide, Kap. 11.2 Trouble shooting of error code (englisch, übersetzt)",
   "url": "https://files.szerelvenybolt.hu/pdf_2024/Samsung/Samsung_AE_CXYDEK_AE_CNWMEG_AE_CXYDGK_AE_CNWMGG_telepitesi_kezikonyv.pdf"
  },
  "stand": "k. A.",
  "hinweis": "Die Quelle nennt je Code nur Bedeutung und Fehlerquelle, keine Maßnahmen.",
  "codes": [
   {
    "code": "E108",
    "titel": "Adresse doppelt vergeben",
    "ursache": [
     "Adresseinstellung doppelt vergeben"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit/Hydro-Unit"
   },
   {
    "code": "E120",
    "titel": "Raumtemperaturfühler Zone 2",
    "ursache": [
     "Raumtemperaturfühler Zone 2: Kurzschluss/Unterbrechung"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E121",
    "titel": "Raumtemperaturfühler",
    "ursache": [
     "Raumtemperaturfühler der Inneneinheit: Kurzschluss/Unterbrechung"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E122",
    "titel": "Fühler Verdampfer-Eintritt",
    "ursache": [
     "Fühler Verdampfer-Eintritt der Inneneinheit: Kurzschluss/Unterbrechung"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E123",
    "titel": "Fühler Verdampfer-Austritt",
    "ursache": [
     "Fühler Verdampfer-Austritt der Inneneinheit: Kurzschluss/Unterbrechung"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E162",
    "titel": "EEPROM-Fehler Außeneinheit",
    "ursache": [
     "EEPROM-Fehler der Außeneinheit"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E163",
    "titel": "EEPROM-Optionseinstellung",
    "ursache": [
     "Fehler in der EEPROM-Optionseinstellung"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E177",
    "titel": "Notsignal Hydro-Box",
    "ursache": [
     "In der Hydro-Box liegt ein Notsignal an"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E201",
    "titel": "Kommunikation Control-Kit/Außeneinheit (Zuordnung)",
    "ursache": [
     "Kommunikationsfehler zwischen Control-Kit und Außeneinheit (Zuordnungsfehler)"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E202",
    "titel": "Kommunikation Control-Kit/Außeneinheit",
    "ursache": [
     "Kommunikationsfehler zwischen Control-Kit und Außeneinheit"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E205",
    "titel": "Kommunikation Inverter-/Lüfterplatine",
    "ursache": [
     "Kommunikationsfehler zwischen Inverter-Mikrocontroller und Lüftermotor-Mikrocontroller der Außeneinheit"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E221",
    "titel": "Außentemperaturfühler",
    "ursache": [
     "Außentemperaturfühler: Unterbrechung/Kurzschluss"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E231",
    "titel": "Fühler COND_OUT",
    "ursache": [
     "Hauptfühler Kondensator-Austritt (COND_OUT): Unterbrechung/Kurzschluss"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E241",
    "titel": "Fühler COND_OUT gelöst",
    "ursache": [
     "Fühler Kondensator-Austritt der Außeneinheit hat sich gelöst"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E251",
    "titel": "Heißgasfühler",
    "ursache": [
     "Heißgas-/Druckgastemperaturfühler (Discharge): Unterbrechung/Kurzschluss"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E262",
    "titel": "Heißgasfühler gelöst",
    "ursache": [
     "Heißgasfühler (Discharge) hat sich gelöst"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E266",
    "titel": "Fühler Verdichterkopf gelöst",
    "ursache": [
     "Fühler Verdichteroberseite hat sich gelöst"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E269",
    "titel": "Sauggasfühler gelöst",
    "ursache": [
     "Sauggasfühler hat sich gelöst"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E276",
    "titel": "Fühler Verdichterkopf",
    "ursache": [
     "Temperaturfühler Verdichteroberseite: Unterbrechung/Kurzschluss"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E291",
    "titel": "Hochdrucksensor",
    "ursache": [
     "Hochdrucksensor: Unterbrechung/Kurzschluss"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E296",
    "titel": "Niederdrucksensor",
    "ursache": [
     "Niederdrucksensor: Unterbrechung/Kurzschluss"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E308",
    "titel": "Sauggasfühler",
    "ursache": [
     "Sauggasfühler: Unterbrechung/Kurzschluss"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E403",
    "titel": "Frostschutzregelung",
    "ursache": [
     "Schutzabschaltung durch Frostschutzregelung"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E407",
    "titel": "Verdichter aus: Hochdruck",
    "ursache": [
     "Verdichter durch Hochdruck-Schutzregelung abgeschaltet"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E410",
    "titel": "Verdichter aus: Niederdruck",
    "ursache": [
     "Verdichter durch Niederdruck-Schutzregelung abgeschaltet"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E416",
    "titel": "Verdichter aus: Heißgastemperatur",
    "ursache": [
     "Verdichter wegen zu hoher Heißgastemperatur abgeschaltet"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E425",
    "titel": "Phasenfolge/Phasenausfall",
    "ursache": [
     "Falsche Phasenfolge oder fehlende Phase an der Außeneinheit erkannt"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E428",
    "titel": "Verdichter aus: Verdichtungsverhältnis",
    "ursache": [
     "Verdichter durch Regelung des Verdichtungsverhältnisses abgeschaltet"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E436",
    "titel": "Frostschutz gegen Platzen",
    "ursache": [
     "Schutzabschaltung gegen Einfrieren/Platzen"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E438",
    "titel": "EVI-Expansionsventil",
    "ursache": [
     "Öffnungsfehler EVI-Expansionsventil (EEV)"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E439",
    "titel": "Kältemittelleck (Stillstand)",
    "ursache": [
     "Kältemittelleck erkannt, während die Anlage nicht in Betrieb ist"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E440",
    "titel": "Heizbetrieb gesperrt (über 43 °C)",
    "ursache": [
     "Heizbetrieb gesperrt, weil die Außentemperatur über 43 °C liegt"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E441",
    "titel": "Kühlbetrieb gesperrt (unter 10 °C)",
    "ursache": [
     "Kühlbetrieb gesperrt, weil die Außentemperatur unter 10 °C liegt"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E443",
    "titel": "Kein Start: Niederdruck",
    "ursache": [
     "Kein Anlauf wegen zu niedrigem Druck"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E458",
    "titel": "Lüfter Außeneinheit",
    "ursache": [
     "Lüfterfehler der Außeneinheit"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E461",
    "titel": "Verdichter-Betriebsfehler",
    "ursache": [
     "[Inverter] Betriebsfehler des Verdichters"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E462",
    "titel": "Stromregelung",
    "ursache": [
     "Verdichter-Stopp durch Gesamtstromregelung oder zu niedriger Strom an CT2"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E464",
    "titel": "DC-Spitzenstrom",
    "ursache": [
     "[Inverter] DC-Spitzenstromfehler"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E465",
    "titel": "Verdichter-Spannungsgrenze",
    "ursache": [
     "Fehler Verdichter-Spannungsbegrenzung"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E466",
    "titel": "Zwischenkreisspannung",
    "ursache": [
     "[Inverter] DC-Zwischenkreisspannung zu niedrig/zu hoch"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E467",
    "titel": "Verdichter-Drehung",
    "ursache": [
     "Drehfehler des Verdichters"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E468",
    "titel": "Verdichter-Stromsensor",
    "ursache": [
     "[Inverter] Fehler Verdichter-Stromsensor"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E469",
    "titel": "Zwischenkreis-Sensor",
    "ursache": [
     "Fehler DC-Zwischenkreissensor"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E471",
    "titel": "EEPROM Lesen/Schreiben (OTP)",
    "ursache": [
     "[Inverter] OTP-Fehler: EEPROM der Außeneinheit kann nicht gelesen/beschrieben werden"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E474",
    "titel": "IPM-Kühlkörper",
    "ursache": [
     "[Inverter] Fehler IPM-Kühlkörper"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E475",
    "titel": "BLDC-Lüfter",
    "ursache": [
     "BLDC-Lüfterfehler der Außeneinheit"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E483",
    "titel": "Überspannung Zwischenkreis",
    "ursache": [
     "Hardware-Überspannung im DC-Zwischenkreis"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E484",
    "titel": "PFC-Überlast",
    "ursache": [
     "PFC-Überlastfehler"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E485",
    "titel": "Eingangsstromsensor",
    "ursache": [
     "[Inverter] Eingangsstromsensor: Unterbrechung/Kurzschluss"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E488",
    "titel": "Netzspannungssensor",
    "ursache": [
     "Fehler Sensor für AC-Eingangsspannung"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E500",
    "titel": "IPM-Übertemperatur",
    "ursache": [
     "IPM-Übertemperatur am Inverter des Verdichters"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E507",
    "titel": "Verdichter aus: Hochdruck/Hochdruckschalter",
    "ursache": [
     "Verdichter wegen Hochdruck abgeschaltet oder Hochdruckschalter offen"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E536",
    "titel": "Kältemittelleck Plattenwärmetauscher",
    "ursache": [
     "Kältemittelleck am Plattenwärmetauscher (PHE)"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E554",
    "titel": "Kältemittelleck (Betrieb)",
    "ursache": [
     "Kältemittelleck während des Betriebs erkannt"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E563",
    "titel": "Mischinstallation Inneneinheit",
    "ursache": [
     "Unzulässige Kombination von Inneneinheiten (Mixed Install)"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E590",
    "titel": "Datenflash",
    "ursache": [
     "[Inverter] Datenflash-Fehler"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E897",
    "titel": "Fühler Speicher-Eintritt",
    "ursache": [
     "Fühler Speicher-Eintritt: Kurzschluss/Unterbrechung"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E899",
    "titel": "Fühler Tw Zone 1",
    "ursache": [
     "Wassertemperaturfühler Zone 1 (Tw): Kurzschluss/Unterbrechung"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E900",
    "titel": "Fühler Tw Zone 2",
    "ursache": [
     "Wassertemperaturfühler Zone 2 (Tw): Kurzschluss/Unterbrechung"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E901",
    "titel": "Fühler Wasser-Eintritt",
    "ursache": [
     "Fühler Wasser-Eintritt: Unterbrechung/Kurzschluss"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E902",
    "titel": "Fühler Wasser-Austritt",
    "ursache": [
     "Fühler Wasser-Austritt: Unterbrechung/Kurzschluss"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E904",
    "titel": "Speicherfühler",
    "ursache": [
     "Warmwasser-Speicherfühler: Kurzschluss/Unterbrechung"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E906",
    "titel": "Fühler Verdampfer-Eintritt außen",
    "ursache": [
     "Fühler Verdampfer-Eintritt der Außeneinheit: Unterbrechung/Kurzschluss"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   },
   {
    "code": "E910",
    "titel": "Fühler Wasseraustritt gelöst",
    "ursache": [
     "Wassertemperaturfühler am Austrittsrohr hat sich gelöst"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E911",
    "titel": "Strömungsschalter offen",
    "ursache": [
     "Strömungsschalter meldet offen (kein Durchfluss)"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E912",
    "titel": "Strömungsschalter geschlossen",
    "ursache": [
     "Strömungsschalter meldet geschlossen, obwohl er offen sein müsste"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E914",
    "titel": "Thermostatanschluss",
    "ursache": [
     "Thermostat falsch angeschlossen"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E916",
    "titel": "Mischerfühler",
    "ursache": [
     "Mischerfühler: Kurzschluss/Unterbrechung"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E919",
    "titel": "Desinfektion nicht abgeschlossen",
    "ursache": [
     "Desinfektionsbetrieb (Legionellenschutz) nicht abgeschlossen"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Hydro-Unit (Innenteil/Regelung)"
   },
   {
    "code": "E973",
    "titel": "Wasserdrucksensor",
    "ursache": [
     "Wasserdrucksensor: Kurzschluss/Unterbrechung"
    ],
    "hinweis": "Fehlerquelle laut Hersteller: Außeneinheit"
   }
  ]
 },
 "mitsubishi-ecodan-puz-wz50vaa": {
  "quelle": {
   "titel": "Mitsubishi Electric Service Manual OCH816 (PUZ-WZ50/60/80VAA), 9-2 Self-Diagnosis Action Table (englisch, übersetzt)",
   "url": "https://library.mitsubishielectric.co.uk/pdf/download_full/4948"
  },
  "stand": "06/2023",
  "hinweis": "Auszug Außeneinheit. Codes P, E und L der Inneneinheit/FTC stehen in deren Unterlagen.",
  "codes": [
   {
    "code": "F5",
    "titel": "Hochdruckschalter 63H offen",
    "ursache": [
     "Stromkreis des Hochdruckschalters 63H ist nach dem Einschalten 3 Minuten lang durchgehend offen",
     "Stecker 63H gelöst oder Kontaktfehler"
    ],
    "abhilfe": [
     "Stecker 63H auf der Platine der Außeneinheit prüfen"
    ]
   },
   {
    "code": "U2",
    "titel": "Heißgastemperatur zu hoch",
    "ursache": [
     "Heißgasfühler TH4 über 125 °C oder 5 Minuten lang durchgehend über 110 °C",
     "Verschmutzter Wärmetauscher der Außeneinheit"
    ]
   },
   {
    "code": "U5",
    "titel": "Überhitzung zu gering",
    "ursache": [
     "Heißgas-Überhitzung 3 Minuten lang ≤ −15 °C, obwohl das Expansionsventil minimal geöffnet ist (Prüfung ab 10 Minuten nach Verdichterstart)"
    ]
   },
   {
    "code": "U8",
    "titel": "Lüftermotor Außeneinheit",
    "ursache": [
     "Drehzahl des DC-Lüftermotors wird im Betrieb nicht erkannt oder ist unplausibel",
     "Fehlfunktion des DC-Lüftermotors"
    ],
    "abhilfe": [
     "DC-Lüftermotor prüfen, ggf. tauschen"
    ]
   },
   {
    "code": "Ud",
    "titel": "Überhitzungsschutz",
    "ursache": [
     "Flüssigkeitsfühler TH3 bzw. Kondensationstemperatur (T63HS) erreicht im Verdichterbetrieb 70 °C oder mehr"
    ]
   },
   {
    "code": "E1",
    "titel": "Fernbedienung: Speicherfehler",
    "ursache": [
     "Daten im nichtflüchtigen Speicher der Fernbedienungsplatine können nicht gelesen werden"
    ]
   },
   {
    "code": "E2",
    "titel": "Fernbedienung: Uhrfehler",
    "ursache": [
     "Uhrfunktion der Fernbedienungsplatine arbeitet nicht korrekt"
    ]
   },
   {
    "code": "E3",
    "titel": "Fernbedienung: Sendefehler",
    "ursache": [
     "Fernbedienung findet 6 Sekunden lang keine freie Übertragungsstrecke und kann nicht senden"
    ]
   },
   {
    "code": "E5",
    "titel": "Fernbedienung: Empfangsfehler",
    "ursache": [
     "Signal-Empfangsfehler der Fernbedienung"
    ]
   },
   {
    "code": "E8",
    "titel": "Kommunikation innen/außen (Empfang)",
    "ursache": [
     "Platine der Außeneinheit empfängt 3 Minuten lang keine gültigen Daten",
     "Kontaktfehler der Verbindungsleitung Innen-/Außeneinheit"
    ],
    "abhilfe": [
     "Verbindungsleitung Innen-/Außeneinheit auf Unterbrechung und lose Klemmen prüfen"
    ]
   },
   {
    "code": "E9",
    "titel": "Kommunikation innen/außen (Senden)",
    "ursache": [
     "Sendefehler der Außeneinheit",
     "Kontaktfehler der Verbindungsleitung Innen-/Außeneinheit"
    ],
    "abhilfe": [
     "Verbindungsleitung Innen-/Außeneinheit prüfen",
     "Spannung aus- und wieder einschalten"
    ]
   }
  ]
 },
 "bosch-condens-7000i-w-gc7000iw-24": {
  "quelle": {
   "titel": "Bosch Condens 7000iW Installations- und Wartungsanleitung für die Fachkraft (6720882447), Tab. 86 Betriebs- und Störungsanzeigen",
   "url": "https://assets.heizung-billiger.de/documents/bomaim_6720882447-000-00.pdf"
  },
  "stand": "2023/07",
  "hinweis": "Angezeigt werden Störungs-Code und Zusatz-Code. Reine Betriebsanzeigen (Klasse O) sind nicht aufgeführt.",
  "codes": [
   {
    "code": "0Y 276",
    "titel": "Vorlauftemperatur über 95 °C",
    "ursache": [
     "Temperatur am Vorlauftemperaturfühler über 95 °C"
    ],
    "abhilfe": [
     "Betriebsdruck der Heizungsanlage prüfen",
     "Wartungshähne öffnen",
     "Heizungspumpe mit Servicefunktion t3 prüfen",
     "Anschlusskabel zur Heizungspumpe prüfen",
     "Heizungspumpe andrehen, ggf. tauschen",
     "Pumpenleistung bzw. Pumpenkennfeld korrekt einstellen und auf maximale Leistung anpassen"
    ],
    "hinweis": "Kann ohne echte Störung auftreten, wenn plötzlich alle Heizkörperventile geschlossen werden. Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "9U 233",
    "titel": "Kodierstecker nicht erkannt",
    "ursache": [
     "Kodierstecker wird nicht erkannt"
    ],
    "abhilfe": [
     "Kodierstecker richtig aufstecken, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "A1 281",
    "titel": "Pumpe erzeugt keinen Druck",
    "ursache": [
     "Die Heizungspumpe erzeugt keinen Druck"
    ],
    "abhilfe": [
     "Betriebsdruck der Heizungsanlage prüfen",
     "Wartungshähne öffnen",
     "Gerät mit Servicefunktion 2.2C entlüften",
     "Heizungspumpe andrehen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "A8 323",
    "titel": "BUS-Kommunikation unterbrochen",
    "ursache": [
     "BUS-Kommunikation unterbrochen"
    ],
    "abhilfe": [
     "Anschlusskabel der BUS-Teilnehmer prüfen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "C1 264",
    "titel": "Gebläse ausgefallen",
    "ursache": [
     "Gebläse ausgefallen"
    ],
    "abhilfe": [
     "Gebläsekabel mit Stecker prüfen, ggf. tauschen",
     "Gebläse auf Verschmutzung und Blockierung prüfen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "C4 273",
    "titel": "24-h-Sicherheitsabschaltung",
    "ursache": [
     "Brenner und Gebläse waren 24 Stunden ununterbrochen in Betrieb und werden zur Sicherheitskontrolle kurz abgeschaltet"
    ],
    "hinweis": "Keine Störung, keine Maßnahme nötig. Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "C6 215",
    "titel": "Gebläse zu schnell",
    "ursache": [
     "Gebläsedrehzahl zu hoch"
    ],
    "abhilfe": [
     "Abgasanlage prüfen, ggf. reinigen oder instandsetzen"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "C6 216",
    "titel": "Gebläse zu langsam",
    "ursache": [
     "Gebläsedrehzahl zu niedrig"
    ],
    "abhilfe": [
     "Gebläsekabel mit Stecker prüfen, ggf. tauschen",
     "Gebläse auf Verschmutzung und Blockierung prüfen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "C7 214",
    "titel": "Gebläse in Sicherheitszeit aus",
    "ursache": [
     "Das Gebläse wird während der Sicherheitszeit abgeschaltet"
    ],
    "abhilfe": [
     "Gebläsekabel mit Stecker prüfen, ggf. tauschen",
     "Gebläse auf Verschmutzung und Blockierung prüfen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "C7 217",
    "titel": "Gebläse läuft nicht",
    "ursache": [
     "Gebläse läuft nicht"
    ],
    "abhilfe": [
     "Gebläsekabel mit Stecker prüfen, ggf. tauschen",
     "Gebläse auf Verschmutzung und Blockierung prüfen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "D3 232",
    "titel": "Externer Schaltkontakt / Temperaturwächter",
    "ursache": [
     "Temperaturwächter TB 1 hat ausgelöst",
     "Temperaturwächter TB 1 defekt",
     "Brücke an den Anschlussklemmen für externen Temperaturwächter TB 1 fehlt",
     "Temperaturbegrenzer verriegelt",
     "Kondensatpumpe ausgefallen"
    ],
    "abhilfe": [
     "Einstellung des Temperaturwächters TB 1 und der Heizungsregelung prüfen",
     "Temperaturfühler und Anschlusskabel auf Unterbrechung oder Kurzschluss prüfen",
     "Brücke am Anschluss für externen Schaltkontakt einbauen",
     "Temperaturbegrenzer entriegeln",
     "Kondensatableitung prüfen, Kondensatpumpe tauschen"
    ],
    "hinweis": "Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "D4 341",
    "titel": "Temperaturanstieg zu schnell",
    "ursache": [
     "Gradientenbegrenzung: zu schneller Temperaturanstieg im Heizbetrieb"
    ],
    "abhilfe": [
     "Betriebsdruck der Heizungsanlage prüfen",
     "Wartungshähne öffnen",
     "Heizungspumpe mit Servicefunktion t3 prüfen",
     "Anschlusskabel zur Heizungspumpe prüfen",
     "Heizungspumpe andrehen, ggf. tauschen",
     "Pumpenleistung bzw. Pumpenkennfeld korrekt einstellen und auf maximale Leistung anpassen"
    ],
    "hinweis": "Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "D5 330",
    "titel": "Externer Vorlauffühler Kurzschluss",
    "ursache": [
     "Externer Vorlauftemperaturfühler (hydraulische Weiche) defekt: Kurzschluss"
    ],
    "abhilfe": [
     "Temperaturfühler und Anschlusskabel auf Kurzschluss prüfen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "D5 331",
    "titel": "Externer Vorlauffühler Unterbrechung",
    "ursache": [
     "Externer Vorlauftemperaturfühler (hydraulische Weiche) defekt: Unterbrechung"
    ],
    "abhilfe": [
     "Temperaturfühler und Anschlusskabel auf Unterbrechung prüfen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "E2 222",
    "titel": "Vorlauffühler Kurzschluss",
    "ursache": [
     "Vorlauftemperaturfühler defekt (Kurzschluss)"
    ],
    "abhilfe": [
     "Temperaturfühler und Anschlusskabel auf Kurzschluss prüfen, ggf. tauschen"
    ],
    "hinweis": "Auch als E2 350 (blockierend). Bleibt die blockierende Störung länger bestehen, wird sie verriegelnd."
   },
   {
    "code": "E2 223",
    "titel": "Vorlauffühler Unterbrechung",
    "ursache": [
     "Vorlauftemperaturfühler defekt (Unterbrechung)"
    ],
    "abhilfe": [
     "Temperaturfühler und Anschlusskabel auf Unterbrechung prüfen, ggf. tauschen"
    ],
    "hinweis": "Auch als E2 351 (blockierend). Bleibt die blockierende Störung länger bestehen, wird sie verriegelnd."
   },
   {
    "code": "E9 224",
    "titel": "Sicherheitstemperaturbegrenzer ausgelöst",
    "ursache": [
     "Wärmeblock-Temperaturbegrenzer hat ausgelöst",
     "Abgastemperaturbegrenzer hat ausgelöst",
     "Differenzdruckwächter hat ausgelöst"
    ],
    "abhilfe": [
     "Wärmeblock- und Abgastemperaturbegrenzer samt Kabel auf Unterbrechung prüfen",
     "Abgasanlage prüfen, ggf. reinigen",
     "Schlauch zwischen Abgasrohr und Differenzdruckwächter prüfen",
     "Betriebsdruck prüfen, mit Servicefunktion 2.2C entlüften",
     "Heizungspumpe prüfen (Servicefunktion t3)",
     "Wärmeblock wasserseitig prüfen"
    ],
    "hinweis": "Blockierend (B) oder verriegelnd (V)."
   },
   {
    "code": "EA 227",
    "titel": "Flamme wird nicht erkannt",
    "ursache": [
     "Flamme wird beim Zünden nicht erkannt"
    ],
    "abhilfe": [
     "Prüfen, ob Gashahn geöffnet ist",
     "Gas-Anschlussdruck prüfen",
     "Netzanschluss prüfen",
     "Elektroden mit Kabel prüfen, ggf. tauschen",
     "Abgasanlage prüfen, ggf. reinigen",
     "Gas-Luft-Verhältnis prüfen",
     "Bei Erdgas: externen Gas-Strömungswächter prüfen",
     "Abfluss des Kondensatsiphons reinigen",
     "Membran in der Mischeinrichtung des Gebläses prüfen",
     "Wärmeblock reinigen",
     "Gasarmatur prüfen, ggf. tauschen",
     "Bei raumluftabhängigem Betrieb Lüftungsöffnungen prüfen"
    ],
    "hinweis": "Nach dem 4. Zündversuch wird aus der blockierenden eine verriegelnde Störung."
   },
   {
    "code": "EA 229",
    "titel": "Ionisationssignal fehlt",
    "ursache": [
     "Kein Ionisationssignal während des Brennerbetriebs"
    ],
    "hinweis": "Der Brenner startet neu. Misslingt der Zündversuch, wird EA 227 angezeigt."
   },
   {
    "code": "EA 261",
    "titel": "Zeitfehler Sicherheitszeit",
    "ursache": [
     "Zeitfehler bei der ersten Sicherheitszeit"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "EH 258",
    "titel": "Systemfehler",
    "ursache": [
     "Systemfehler: Steuereinheit- oder Kodierstecker-Fehler"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "F0 238",
    "titel": "Gasarmatur / Steuergerät",
    "ursache": [
     "Anschlusskabel der Gasarmatur, Gasarmatur oder Steuergerät defekt"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "F7 228",
    "titel": "Fremdlicht/Flamme bei Brenner aus",
    "ursache": [
     "Obwohl der Brenner abgeschaltet ist, wird eine Flamme erkannt"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "FA 306",
    "titel": "Flamme nach Gasabschaltung",
    "ursache": [
     "Nach der Gasabschaltung wird eine Flamme erkannt"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "Fd 231",
    "titel": "Netzspannung unterbrochen",
    "ursache": [
     "Netzspannung wurde unterbrochen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "H11",
    "titel": "Warmwasserfühler defekt",
    "ursache": [
     "Warmwasser-Temperaturfühler defekt"
    ],
    "abhilfe": [
     "Kabel am Temperaturfühler abziehen",
     "Temperaturfühler prüfen, ggf. tauschen",
     "Anschlusskabel auf Unterbrechung oder Kurzschluss prüfen"
    ],
    "hinweis": "Nicht blockierend (R): Anlage bleibt in Betrieb."
   },
   {
    "code": "H12",
    "titel": "Speicherfühler defekt",
    "ursache": [
     "Speichertemperaturfühler defekt"
    ],
    "abhilfe": [
     "Kabel am Temperaturfühler abziehen",
     "Temperaturfühler prüfen, ggf. tauschen",
     "Anschlusskabel auf Unterbrechung oder Kurzschluss prüfen"
    ],
    "hinweis": "Nicht blockierend (R): Anlage bleibt in Betrieb."
   },
   {
    "code": "H13",
    "titel": "Inspektionsintervall erreicht",
    "ursache": [
     "Das eingestellte Inspektionsintervall ist erreicht"
    ],
    "abhilfe": [
     "Inspektion durchführen",
     "Nicht blockierende Störung zurücksetzen"
    ],
    "hinweis": "Nicht blockierend (R)."
   }
  ]
 },
 "vaillant-ecotec-plus-vc-25cs-1-5": {
  "quelle": {
   "titel": "Vaillant ecoTEC plus VC../VCW.. Betriebsanleitung (0020282227_06), Anhang C Fehlercodes",
   "url": "https://www.vaillant.at/api/download/product/de/_ecotec-plus-vc-15cs1%E2%80%915---vc-25cs1-5_1491652.pdf"
  },
  "stand": "18.05.2026",
  "hinweis": "Der Hersteller zeigt in dieser Anleitung nur einen Auszug der Codes. Die vollständige Liste steht in der Installations- und Wartungsanleitung.",
  "codes": [
   {
    "code": "F.022",
    "titel": "Wassermangel",
    "ursache": [
     "Kein oder zu wenig Wasser im Gerät bzw. Wasserdruck zu niedrig",
     "Wassermangel in der Heizungsanlage"
    ],
    "abhilfe": [
     "Fülldruck der Heizungsanlage prüfen",
     "Heizwasser nachfüllen"
    ]
   },
   {
    "code": "F.028",
    "titel": "Zündung erfolglos",
    "ursache": [
     "Das Flammensignal wurde während der Zündphase nicht erkannt",
     "Nach fünf erfolglosen Zündversuchen hat das Gerät auf Störung geschaltet"
    ],
    "abhilfe": [
     "Prüfen, ob der Gasabsperrhahn geöffnet ist",
     "Entstörtaste länger als 3 Sekunden drücken (maximal 3 Wiederholungen)",
     "Lässt sich die Zündstörung nicht beheben: Fachhandwerker/Kundendienst"
    ]
   },
   {
    "code": "F.281",
    "titel": "Flammenausfall in Stabilisierung",
    "ursache": [
     "Die Flamme ist während der Stabilisierungszeit ausgefallen",
     "Nach fünf erfolglosen Zündversuchen hat das Gerät auf Störung geschaltet"
    ],
    "abhilfe": [
     "Prüfen, ob der Gasabsperrhahn geöffnet ist",
     "Entstörtaste länger als 3 Sekunden drücken (maximal 3 Wiederholungen)",
     "Lässt sich die Zündstörung nicht beheben: Fachhandwerker/Kundendienst"
    ]
   }
  ]
 },
 "vaillant-arotherm-plus-vwl-75-8-1": {
  "hinweis": "Laut Installationsanleitung der Außeneinheit (8000041775_04) erscheinen Fehlercodes am Regler der Inneneinheit. Die Tabelle steht in der Installationsanleitung der Inneneinheit, die hier noch nicht ausgewertet ist."
 },
 "buderus-logatherm-wlw186i-10-ar": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "bosch-compress-cs8800iaw-11": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "idm-aero-alm-2-8": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-200-w-b2hf-25": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoladens-300-c": {
  "quelle": {
   "titel": "Viessmann Serviceanleitung für die Fachkraft Vitoladens 300-C Typ BC3, 12,9 bis 28,9 kW (5681856 DE 7/2022), Kapitel Störungscodes",
   "url": "https://community.viessmann.de/viessmann/attachments/viessmann/customers-oil/22794/1/5681856VSA00007_1.pdf"
  },
  "stand": "7/2022",
  "hinweis": "Die Anleitung gilt für Typ BC3. Für die Ausführungen BC3B/J3RB können einzelne Codes abweichen. Codes der Solar-Temperatursensoren sind gekürzt beschrieben, weil die Sensorsymbole im PDF nicht lesbar sind.",
  "codes": [
   {
    "code": "10",
    "titel": "Kurzschluss Außentemperatursensor",
    "ursache": [
     "Kurzschluss Außentemperatursensor"
    ],
    "abhilfe": [
     "Außentemperatursensor prüfen"
    ],
    "hinweis": "Verhalten der Anlage: Regelt nach 0 °C Außentemperatur"
   },
   {
    "code": "18",
    "titel": "Unterbrechung Außentemperatursensor",
    "ursache": [
     "Unterbrechung Außentemperatursensor"
    ],
    "abhilfe": [
     "Außentemperatursensor prüfen"
    ],
    "hinweis": "Verhalten der Anlage: Regelt nach 0 °C Außentemperatur"
   },
   {
    "code": "30",
    "titel": "Kurzschluss Kesseltemperatursensor",
    "ursache": [
     "Kurzschluss Kesseltemperatursensor"
    ],
    "abhilfe": [
     "Kesseltemperatursensor prüfen"
    ],
    "hinweis": "Verhalten der Anlage: Brenner blockiert"
   },
   {
    "code": "38",
    "titel": "Unterbrechung Kesseltemperatursensor",
    "ursache": [
     "Unterbrechung Kesseltemperatursensor"
    ],
    "abhilfe": [
     "Kesseltemperatursensor prüfen"
    ],
    "hinweis": "Verhalten der Anlage: Brenner blockiert"
   },
   {
    "code": "40",
    "titel": "Kurzschluss Vorlauftemperatursensor Heizkreis 2 (mit Mischer)",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Heizkreis 2 (mit Mischer)"
    ],
    "abhilfe": [
     "Vorlauftemperatursensor prüfen"
    ],
    "hinweis": "Verhalten der Anlage: Mischer wird zugefahren"
   },
   {
    "code": "44",
    "titel": "Kurzschluss Vorlauftemperatursensor Heizkreis 3 (mit Mischer)",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Heizkreis 3 (mit Mischer)"
    ],
    "abhilfe": [
     "Vorlauftemperatursensor prüfen"
    ],
    "hinweis": "Verhalten der Anlage: Mischer wird zugefahren"
   },
   {
    "code": "48",
    "titel": "Unterbrechung Vorlauftemperatursensor Heizkreis 2 (mit Mischer)",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Heizkreis 2 (mit Mischer)"
    ],
    "abhilfe": [
     "Vorlauftemperatursensor prüfen"
    ],
    "hinweis": "Verhalten der Anlage: Mischer wird zugefahren"
   },
   {
    "code": "4C",
    "titel": "Unterbrechung Vorlauftemperatursensor Heizkreis 3 (mit Mischer)",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Heizkreis 3 (mit Mischer)"
    ],
    "abhilfe": [
     "Vorlauftemperatursensor prüfen"
    ],
    "hinweis": "Verhalten der Anlage: Mischer wird zugefahren"
   },
   {
    "code": "50",
    "titel": "Kurzschluss Speichertemperatursensor",
    "ursache": [
     "Kurzschluss Speichertemperatursensor"
    ],
    "abhilfe": [
     "Sensoren prüfen"
    ],
    "hinweis": "Verhalten der Anlage: Keine Warmwasserbereitung durch den Heizkessel"
   },
   {
    "code": "58",
    "titel": "Unterbrechung Speichertemperatursensor",
    "ursache": [
     "Unterbrechung Speichertemperatursensor"
    ],
    "abhilfe": [
     "Sensoren prüfen"
    ],
    "hinweis": "Verhalten der Anlage: Keine Warmwasserbereitung durch den Heizkessel"
   },
   {
    "code": "90",
    "titel": "Kurzschluss Temperatursensor am Solarregelungs-Modul",
    "ursache": [
     "Kurzschluss Temperatursensor am Solarregelungs-Modul"
    ],
    "abhilfe": [
     "Sensor am Solarregelungs-Modul bzw. an der Vitosolic prüfen"
    ]
   },
   {
    "code": "91",
    "titel": "Kurzschluss Temperatursensor am Solarregelungs-Modul",
    "ursache": [
     "Kurzschluss Temperatursensor am Solarregelungs-Modul"
    ],
    "abhilfe": [
     "Sensor am Solarregelungs-Modul bzw. an der Vitosolic prüfen"
    ]
   },
   {
    "code": "92",
    "titel": "Kurzschluss Kollektortemperatursensor",
    "ursache": [
     "Kurzschluss Kollektortemperatursensor"
    ],
    "abhilfe": [
     "Sensor am Solarregelungs-Modul bzw. an der Vitosolic prüfen"
    ]
   },
   {
    "code": "93",
    "titel": "Kurzschluss Speichertemperatursensor (Anschluss S3 Vitosolic 100)",
    "ursache": [
     "Kurzschluss Speichertemperatursensor (Anschluss S3 Vitosolic 100)"
    ],
    "abhilfe": [
     "Temperatursensor an Anschluss S3 der Vitosolic 100 prüfen"
    ]
   },
   {
    "code": "94",
    "titel": "Kurzschluss Speichertemperatursensor (Solar)",
    "ursache": [
     "Kurzschluss Speichertemperatursensor (Solar)"
    ],
    "abhilfe": [
     "Sensor am Solarregelungs-Modul bzw. an der Vitosolic prüfen"
    ]
   },
   {
    "code": "98",
    "titel": "Unterbrechung Temperatursensor am Solarregelungs-Modul",
    "ursache": [
     "Unterbrechung Temperatursensor am Solarregelungs-Modul"
    ],
    "abhilfe": [
     "Sensor am Solarregelungs-Modul bzw. an der Vitosolic prüfen"
    ]
   },
   {
    "code": "99",
    "titel": "Unterbrechung Temperatursensor am Solarregelungs-Modul",
    "ursache": [
     "Unterbrechung Temperatursensor am Solarregelungs-Modul"
    ],
    "abhilfe": [
     "Sensor am Solarregelungs-Modul bzw. an der Vitosolic prüfen"
    ]
   },
   {
    "code": "9A",
    "titel": "Unterbrechung Kollektortemperatursensor",
    "ursache": [
     "Unterbrechung Kollektortemperatursensor"
    ],
    "abhilfe": [
     "Sensor am Solarregelungs-Modul bzw. an der Vitosolic prüfen"
    ]
   },
   {
    "code": "9b",
    "titel": "Unterbrechung Speichertemperatursensor (Anschluss S3 Vitosolic 100)",
    "ursache": [
     "Unterbrechung Speichertemperatursensor (Anschluss S3 Vitosolic 100)"
    ],
    "abhilfe": [
     "Temperatursensor an Anschluss S3 der Vitosolic 100 prüfen"
    ]
   },
   {
    "code": "9C",
    "titel": "Unterbrechung Speichertemperatursensor (Solar)",
    "ursache": [
     "Unterbrechung Speichertemperatursensor (Solar)"
    ],
    "abhilfe": [
     "Sensor am Solarregelungs-Modul bzw. an der Vitosolic prüfen"
    ]
   },
   {
    "code": "9E",
    "titel": "Zu geringer oder kein Volumenstrom im Kollektorkreis oder Temperaturwächter hat ausgelöst",
    "ursache": [
     "Zu geringer oder kein Volumenstrom im Kollektorkreis oder Temperaturwächter hat ausgelöst"
    ],
    "abhilfe": [
     "Solarkreispumpe und Solarkreis prüfen",
     "Fehlermeldung quittieren"
    ]
   },
   {
    "code": "9F",
    "titel": "Fehler Solarregelungs-Modul oder Vitosolic",
    "ursache": [
     "Fehler Solarregelungs-Modul oder Vitosolic"
    ],
    "abhilfe": [
     "Solarregelungs-Modul oder Vitosolic austauschen"
    ]
   },
   {
    "code": "A7",
    "titel": "Bedienteil defekt",
    "ursache": [
     "Bedienteil defekt"
    ],
    "abhilfe": [
     "Bedienteil austauschen"
    ]
   },
   {
    "code": "b0",
    "titel": "Kurzschluss Abgastemperatursensor",
    "ursache": [
     "Kurzschluss Abgastemperatursensor"
    ],
    "abhilfe": [
     "Abgastemperatursensor prüfen"
    ]
   },
   {
    "code": "b1",
    "titel": "Kommunikationsfehler Bedieneinheit",
    "ursache": [
     "Kommunikationsfehler Bedieneinheit"
    ],
    "abhilfe": [
     "Anschlüsse prüfen, ggf. Bedieneinheit austauschen"
    ]
   },
   {
    "code": "b5",
    "titel": "Interner Fehler",
    "ursache": [
     "Interner Fehler"
    ],
    "abhilfe": [
     "Regelung austauschen"
    ]
   },
   {
    "code": "b7",
    "titel": "Fehler Kessel-Codierstecker",
    "ursache": [
     "Fehler Kessel-Codierstecker"
    ],
    "abhilfe": [
     "Kessel-Codierstecker einstecken oder, falls defekt, austauschen"
    ]
   },
   {
    "code": "b8",
    "titel": "Unterbrechung Abgastemperatursensor",
    "ursache": [
     "Unterbrechung Abgastemperatursensor"
    ],
    "abhilfe": [
     "Abgastemperatursensor prüfen"
    ]
   },
   {
    "code": "bA",
    "titel": "Kommunikationsfehler Erweiterungssatz Heizkreis 2 (mit Mischer)",
    "ursache": [
     "Kommunikationsfehler Erweiterungssatz Heizkreis 2 (mit Mischer)"
    ],
    "abhilfe": [
     "Anschlüsse und Codierung Erweiterungssatz prüfen"
    ]
   },
   {
    "code": "bb",
    "titel": "Kommunikationsfehler Erweiterungssatz Heizkreis 3 (mit Mischer)",
    "ursache": [
     "Kommunikationsfehler Erweiterungssatz Heizkreis 3 (mit Mischer)"
    ],
    "abhilfe": [
     "Anschlüsse und Codierung Erweiterungssatz prüfen"
    ]
   },
   {
    "code": "bC",
    "titel": "Kommunikationsfehler Fernbedienung Vitotrol Heizkreis 1 (ohne Mischer)",
    "ursache": [
     "Kommunikationsfehler Fernbedienung Vitotrol Heizkreis 1 (ohne Mischer)"
    ],
    "abhilfe": [
     "Anschlüsse, Leitung, Codieradresse „A0“ und Einstellung der Fernbedienung prüfen"
    ]
   },
   {
    "code": "bd",
    "titel": "Kommunikationsfehler Fernbedienung Vitotrol Heizkreis 2 (mit Mischer)",
    "ursache": [
     "Kommunikationsfehler Fernbedienung Vitotrol Heizkreis 2 (mit Mischer)"
    ],
    "abhilfe": [
     "Anschlüsse, Leitung, Codieradresse „A0“ und Einstellung der Fernbedienung prüfen"
    ]
   },
   {
    "code": "bE",
    "titel": "Kommunikationsfehler Fernbedienung Vitotrol Heizkreis 3 (mit Mischer)",
    "ursache": [
     "Kommunikationsfehler Fernbedienung Vitotrol Heizkreis 3 (mit Mischer)"
    ],
    "abhilfe": [
     "Anschlüsse, Leitung, Codieradresse „A0“ und Einstellung der Fernbedienung prüfen"
    ]
   },
   {
    "code": "bF",
    "titel": "Falsches Kommunikationsmodul LON",
    "ursache": [
     "Falsches Kommunikationsmodul LON"
    ],
    "abhilfe": [
     "Kommunikationsmodul LON austauschen"
    ]
   },
   {
    "code": "C1",
    "titel": "Kommunikationsfehler Erweiterung EA1",
    "ursache": [
     "Kommunikationsfehler Erweiterung EA1"
    ],
    "abhilfe": [
     "Anschlüsse prüfen"
    ]
   },
   {
    "code": "C2",
    "titel": "Kommunikationsfehler Solarregelungs-Modul oder Vitosolic",
    "ursache": [
     "Kommunikationsfehler Solarregelungs-Modul oder Vitosolic"
    ],
    "abhilfe": [
     "Solarregelungs-Modul oder Vitosolic prüfen"
    ]
   },
   {
    "code": "C6",
    "titel": "Kommunikationsfehler drehzahlgeregelte externe Heizkreispumpe Heizkreis 2",
    "ursache": [
     "Kommunikationsfehler drehzahlgeregelte externe Heizkreispumpe Heizkreis 2"
    ],
    "abhilfe": [
     "Einstellung Codieradresse „E5“ prüfen"
    ]
   },
   {
    "code": "C7",
    "titel": "Kommunikationsfehler drehzahlgeregelte externe Heizkreispumpe Heizkreis 1",
    "ursache": [
     "Kommunikationsfehler drehzahlgeregelte externe Heizkreispumpe Heizkreis 1"
    ],
    "abhilfe": [
     "Einstellung Codieradresse „E5“ prüfen"
    ]
   },
   {
    "code": "C8",
    "titel": "Kommunikationsfehler drehzahlgeregelte externe Heizkreispumpe Heizkreis 3",
    "ursache": [
     "Kommunikationsfehler drehzahlgeregelte externe Heizkreispumpe Heizkreis 3"
    ],
    "abhilfe": [
     "Einstellung Codieradresse „E5“ prüfen"
    ]
   },
   {
    "code": "Cd",
    "titel": "Kommunikationsfehler Vitocom 100 (KM-BUS)",
    "ursache": [
     "Kommunikationsfehler Vitocom 100 (KM-BUS)"
    ],
    "abhilfe": [
     "Anschlüsse, Vitocom 100 und Codieradresse „95“ prüfen"
    ]
   },
   {
    "code": "CF",
    "titel": "Kommunikationsfehler Kommunikationsmodul LON",
    "ursache": [
     "Kommunikationsfehler Kommunikationsmodul LON"
    ],
    "abhilfe": [
     "Kommunikationsmodul LON austauschen"
    ]
   },
   {
    "code": "d6",
    "titel": "Eingang DE1 an Erweiterung EA1 meldet Störung",
    "ursache": [
     "Eingang DE1 an Erweiterung EA1 meldet Störung"
    ],
    "abhilfe": [
     "Fehler am betroffenen Gerät beseitigen"
    ]
   },
   {
    "code": "d7",
    "titel": "Eingang DE2 an Erweiterung EA1 meldet Störung",
    "ursache": [
     "Eingang DE2 an Erweiterung EA1 meldet Störung"
    ],
    "abhilfe": [
     "Fehler am betroffenen Gerät beseitigen"
    ]
   },
   {
    "code": "d8",
    "titel": "Eingang DE3 an Erweiterung EA1 meldet Störung",
    "ursache": [
     "Eingang DE3 an Erweiterung EA1 meldet Störung"
    ],
    "abhilfe": [
     "Fehler am betroffenen Gerät beseitigen"
    ]
   },
   {
    "code": "dA",
    "titel": "Kurzschluss Raumtemperatursensor Heizkreis 1 (ohne Mischer)",
    "ursache": [
     "Kurzschluss Raumtemperatursensor Heizkreis 1 (ohne Mischer)"
    ],
    "abhilfe": [
     "Raumtemperatursensor Heizkreis 1 prüfen"
    ]
   },
   {
    "code": "db",
    "titel": "Kurzschluss Raumtemperatursensor Heizkreis 2 (mit Mischer)",
    "ursache": [
     "Kurzschluss Raumtemperatursensor Heizkreis 2 (mit Mischer)"
    ],
    "abhilfe": [
     "Raumtemperatursensor Heizkreis 2 prüfen"
    ]
   },
   {
    "code": "dC",
    "titel": "Kurzschluss Raumtemperatursensor Heizkreis 3 (mit Mischer)",
    "ursache": [
     "Kurzschluss Raumtemperatursensor Heizkreis 3 (mit Mischer)"
    ],
    "abhilfe": [
     "Raumtemperatursensor Heizkreis 3 prüfen"
    ]
   },
   {
    "code": "dd",
    "titel": "Unterbrechung Raumtemperatursensor Heizkreis 1 (ohne Mischer)",
    "ursache": [
     "Unterbrechung Raumtemperatursensor Heizkreis 1 (ohne Mischer)"
    ],
    "abhilfe": [
     "Raumtemperatursensor Heizkreis 1 und Einstellung der Fernbedienung prüfen"
    ]
   },
   {
    "code": "dE",
    "titel": "Unterbrechung Raumtemperatursensor Heizkreis 2 (mit Mischer)",
    "ursache": [
     "Unterbrechung Raumtemperatursensor Heizkreis 2 (mit Mischer)"
    ],
    "abhilfe": [
     "Raumtemperatursensor Heizkreis 2 und Einstellung der Fernbedienung prüfen"
    ]
   },
   {
    "code": "dF",
    "titel": "Unterbrechung Raumtemperatursensor Heizkreis 3 (mit Mischer)",
    "ursache": [
     "Unterbrechung Raumtemperatursensor Heizkreis 3 (mit Mischer)"
    ],
    "abhilfe": [
     "Raumtemperatursensor Heizkreis 3 und Einstellung der Fernbedienung prüfen"
    ]
   },
   {
    "code": "E0",
    "titel": "Fehler externer LON-Teilnehmer",
    "ursache": [
     "Fehler externer LON-Teilnehmer"
    ],
    "abhilfe": [
     "Anschlüsse und LON-Teilnehmer prüfen"
    ]
   },
   {
    "code": "E4",
    "titel": "Fehler Versorgungsspannung 24 V",
    "ursache": [
     "Fehler Versorgungsspannung 24 V"
    ],
    "abhilfe": [
     "Regelung austauschen"
    ]
   },
   {
    "code": "E5",
    "titel": "Fehler Flammenverstärker",
    "ursache": [
     "Fehler Flammenverstärker"
    ],
    "abhilfe": [
     "Entriegelungstaste R betätigen.",
     "Falls der Brenner nicht wieder in Betrieb geht: Regelung austauschen"
    ]
   },
   {
    "code": "E6",
    "titel": "Ölvorwärmer schaltet nicht in tolerierter Zeit",
    "ursache": [
     "Ölvorwärmer schaltet nicht in tolerierter Zeit"
    ],
    "abhilfe": [
     "Ölvorwärmer und Zuleitung prüfen, ggf. austauschen",
     "Entriegelungstaste R betätigen."
    ]
   },
   {
    "code": "F0",
    "titel": "Kommunikationsfehler Brennersteuergerät",
    "ursache": [
     "Kommunikationsfehler Brennersteuergerät"
    ],
    "abhilfe": [
     "Regelung austauschen"
    ]
   },
   {
    "code": "F1",
    "titel": "Abgastemperaturbegrenzer hat ausgelöst",
    "ursache": [
     "Abgastemperaturbegrenzer hat ausgelöst"
    ],
    "abhilfe": [
     "Füllstand der Heizungsanlage prüfen",
     "Anlage entlüften",
     "Entriegelungstaste R nach Abkühlen der Abgasanlage betätigen"
    ]
   },
   {
    "code": "F2",
    "titel": "Temperaturbegrenzer hat ausgelöst",
    "ursache": [
     "Temperaturbegrenzer hat ausgelöst"
    ],
    "abhilfe": [
     "Füllstand der Heizungsanlage prüfen",
     "Umwälzpumpe prüfen",
     "Anlage entlüften",
     "Temperaturbegrenzer und Verbindungsleitungen prüfen",
     "Entriegelungstaste R betätigen."
    ]
   },
   {
    "code": "F3",
    "titel": "Flammensignal ist beim Brennerstart bereits vorhanden",
    "ursache": [
     "Flammensignal ist beim Brennerstart bereits vorhanden"
    ],
    "abhilfe": [
     "Zündelektroden, Elektrodenabstände und Verbindungsleitungen prüfen",
     "Entriegelungstaste R betätigen."
    ]
   },
   {
    "code": "F4",
    "titel": "Keine Flammenbildung nach Ablauf der Sicherheitszeit",
    "ursache": [
     "Keine Flammenbildung nach Ablauf der Sicherheitszeit"
    ],
    "abhilfe": [
     "Ölversorgung prüfen",
     "Zündelektroden, Elektrodenabstände und Verbindungsleitungen prüfen",
     "Düse prüfen",
     "Spule des Magnetventils prüfen",
     "Einstellungen ggf. korrigieren, verschmutzte Teile reinigen, defekte Teile austauschen",
     "Entriegelungstaste R betätigen."
    ]
   },
   {
    "code": "F5",
    "titel": "Luftdruckwächter schaltet nicht",
    "ursache": [
     "Luftdruckwächter schaltet nicht"
    ],
    "abhilfe": [
     "Luftdruckwächter prüfen, ggf. austauschen",
     "Entriegelungstaste R betätigen."
    ],
    "hinweis": "Verhalten der Anlage: Brenner auf Störung"
   },
   {
    "code": "F6",
    "titel": "Keine Ansteuerung der Brennstoffventile oder keine Rückmeldung Brennstoffventil BV 2",
    "ursache": [
     "Keine Ansteuerung der Brennstoffventile oder keine Rückmeldung Brennstoffventil BV 2"
    ],
    "abhilfe": [
     "Anschlussleitungen und Steckverbindungen der Brennstoffventile prüfen oder BV 2 austauschen",
     "Entriegelungstaste R betätigen."
    ],
    "hinweis": "Verhalten der Anlage: Brenner auf Störung"
   },
   {
    "code": "F8",
    "titel": "Brennstoffventil BV 1 schließt verspätet",
    "ursache": [
     "Brennstoffventil BV 1 schließt verspätet"
    ],
    "abhilfe": [
     "Düse prüfen",
     "Ölversorgungsleitung entlüften",
     "Magnetventil prüfen",
     "Entriegelungstaste R betätigen."
    ],
    "hinweis": "Verhalten der Anlage: Brenner auf Störung"
   },
   {
    "code": "F9",
    "titel": "Gebläsedrehzahl wird nicht erreicht",
    "ursache": [
     "Gebläsedrehzahl wird nicht erreicht"
    ],
    "abhilfe": [
     "Gebläse und Verbindungsleitungen zum Gebläse prüfen",
     "Entriegelungstaste R betätigen."
    ],
    "hinweis": "Verhalten der Anlage: Brenner auf Störung"
   },
   {
    "code": "FA",
    "titel": "Gebläsestillstand wird nicht erreicht",
    "ursache": [
     "Gebläsestillstand wird nicht erreicht"
    ],
    "abhilfe": [
     "Gebläse und Verbindungsleitungen zum Gebläse prüfen",
     "Entriegelungstaste R betätigen."
    ],
    "hinweis": "Verhalten der Anlage: Brenner auf Störung"
   },
   {
    "code": "Fb",
    "titel": "3 x Flammenabriss während des Betriebs",
    "ursache": [
     "3 x Flammenabriss während des Betriebs"
    ],
    "abhilfe": [
     "Ölversorgung prüfen",
     "Düse prüfen",
     "Entriegelungstaste R betätigen."
    ],
    "hinweis": "Verhalten der Anlage: Brenner auf Störung"
   },
   {
    "code": "Fd",
    "titel": "Kessel-Codierstecker fehlt / Fehler Feuerungsautomat",
    "ursache": [
     "Kessel-Codierstecker fehlt",
     "Fehler Feuerungsautomat"
    ],
    "abhilfe": [
     "Kessel-Codierstecker einstecken",
     "Entriegelungstaste R betätigen.",
     "Falls Störung nicht behoben: Regelung austauschen"
    ],
    "hinweis": "Verhalten der Anlage: Brenner auf Störung, zusätzlich wird Fehler b7 angezeigt."
   },
   {
    "code": "FE",
    "titel": "Kessel-Codierstecker oder Grundleiterplatte defekt oder falscher Kessel-Codierstecker",
    "ursache": [
     "Kessel-Codierstecker oder Grundleiterplatte defekt oder falscher Kessel-Codierstecker"
    ],
    "abhilfe": [
     "Entriegelungstaste R betätigen.",
     "Falls Störung nicht behoben: Kessel-Codierstecker prüfen bzw. Codierstecker oder Regelung austauschen"
    ],
    "hinweis": "Verhalten der Anlage: Brenner blockiert oder auf Störung"
   },
   {
    "code": "FF",
    "titel": "Interner Fehler",
    "ursache": [
     "Interner Fehler"
    ],
    "abhilfe": [
     "Gerät neu einschalten. Falls es nicht wieder in Betrieb geht: Regelung austauschen"
    ],
    "hinweis": "Verhalten der Anlage: Brenner blockiert"
   }
  ]
 },
 "buderus-logano-plus-kb195i-2": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "bosch-olio-condens-7000-f-18": {
  "quelle": {
   "titel": "Bosch Olio Condens 7000F Installationsanleitung für den Fachmann (6720887163, 2024/11), Tab. 26 Sicherheitsabschaltungen",
   "url": "https://assets.heizung-billiger.de/documents/bomaim_6720887163-000-00.pdf"
  },
  "stand": "2024/11",
  "hinweis": "Angezeigt werden Service-Code und Fehlercode, z. B. 6U 597. Die Art steht jeweils unten: V = verriegelnd, B = blockierend, A = Anlagenstörung.",
  "codes": [
   {
    "code": "1C 526",
    "titel": "Fühlerdifferenz Abgastemperaturfühler",
    "ursache": [
     "Die 2 Fühlerelemente im Abgastemperaturfühler zeigen eine zu große Differenz"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1F 525",
    "titel": "Abgastemperatur über Maximalwert",
    "ursache": [
     "Die Abgastemperatur hat die Auslösetemperatur des Sicherheitstemperaturbegrenzers erreicht"
    ],
    "abhilfe": [
     "Heizkessel auf Verschmutzung prüfen, ggf. reinigen",
     "Position des Abgastemperaturfühlers prüfen, ggf. reinigen",
     "Steckverbindung prüfen, Kontaktprobleme beseitigen",
     "Fühlerwerte prüfen, ggf. Temperaturfühler austauschen",
     "Spannungswerte am Temperaturfühler prüfen, ggf. Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1H 530",
    "titel": "Abgastemperatur zu hoch",
    "ursache": [
     "Kessel und/oder Abgaswärmetauscher verschmutzt"
    ],
    "abhilfe": [
     "Heizkessel auf Verschmutzung prüfen, ggf. reinigen",
     "Position des Abgastemperaturfühlers prüfen, ggf. reinigen",
     "Steckverbindung prüfen, Kontaktprobleme beseitigen",
     "Fühlerwerte prüfen, ggf. Temperaturfühler austauschen",
     "Spannungswerte am Temperaturfühler prüfen, ggf. Feuerungsautomat austauschen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "1L 527",
    "titel": "Kurzschluss zwischen Abgasfühler 1 und 2",
    "ursache": [
     "Im Testmodus für den Fühler wurde ein Fehler festgestellt"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1L 529",
    "titel": "Kurzschluss Abgastemperaturfühler",
    "ursache": [
     "Am Abgastemperaturfühler wurde eine zu hohe Temperatur (≥ +150 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1P 528",
    "titel": "Unterbrechung Abgastemperaturfühler",
    "ursache": [
     "Am Abgastemperaturfühler wurde eine zu niedrige Temperatur (≤ −5 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4A 520",
    "titel": "Vorlauftemperatur über Maximalwert",
    "ursache": [
     "Die Kesseltemperatur hat die Temperatur des STB erreicht (nur bei ungünstiger Hydraulik)"
    ],
    "abhilfe": [
     "Hydraulik prüfen",
     "Rückschlagventil im Heizkreis prüfen, ggf. nachrüsten",
     "Schwerkraftbremsen in Arbeitsstellung?",
     "Prüfen, ob Luft im System ist"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4U 521",
    "titel": "Fühlerdifferenz Kesselvorlauffühler",
    "ursache": [
     "Die 2 Fühlerelemente im Vorlauftemperaturfühler zeigen eine zu große Differenz"
    ],
    "abhilfe": [
     "Prüfen, ob Vor- und Rücklauf richtig angeschlossen sind",
     "Steckverbindungen am Vorlauffühler und Feuerungsautomat auf Verschmutzung prüfen",
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4U 522",
    "titel": "Kurzschluss zwischen Kesselvorlauffühler 1 und 2",
    "ursache": [
     "Am Vorlauftemperaturfühler wurde eine zu hohe Temperatur (≥ +130 °C) gemessen"
    ],
    "abhilfe": [
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen",
     "Fühlerkabel prüfen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4U 524",
    "titel": "Kurzschluss Kesselvorlauffühler",
    "ursache": [
     "Am Vorlauftemperaturfühler wurde eine zu hohe Temperatur (≥ +130 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung und Steckverbindungen prüfen, ggf. austauschen",
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4Y 523",
    "titel": "Unterbrechung Kesselvorlauffühler",
    "ursache": [
     "Am Vorlauftemperaturfühler wurde eine zu niedrige Temperatur (≤ −5 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung und Steckverbindungen prüfen, ggf. austauschen",
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "5L 542",
    "titel": "Kommunikation unvollständig",
    "ursache": [
     "Fehlerhafte Kommunikation zwischen MX25 und Feuerungsautomat"
    ],
    "abhilfe": [
     "Verkabelung und Steckverbindungen zwischen Feuerungsautomat und MX25 prüfen",
     "MX25 austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "5L 543",
    "titel": "Keine Kommunikation",
    "ursache": [
     "Keine Kommunikation zwischen MX25 und Feuerungsautomat",
     "Feuerungsautomat ist im Notbetrieb"
    ],
    "abhilfe": [
     "Zuerst prüfen, ob 7P 549 vorliegt",
     "Verkabelung und Steckverbindungen zwischen Feuerungsautomat und MX25 prüfen",
     "MX25 austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "5P 552",
    "titel": "Zu viele Entriegelungen über Schnittstelle",
    "ursache": [
     "In kurzer Zeit wurden zu viele Entriegelungen über die Schnittstelle empfangen"
    ],
    "abhilfe": [
     "Prüfen, ob die Taste reset am Regelgerät klemmt"
    ],
    "hinweis": "Entstörung nur über die Taste reset am Feuerungsautomat. Verriegelnd (V)."
   },
   {
    "code": "6C 509",
    "titel": "Eingang Flammenfühler defekt",
    "ursache": [
     "Bei der Prüfung der Eingangsbeschaltung des Flammenfühlers wurde ein Fehler erkannt"
    ],
    "abhilfe": [
     "Position des Flammenfühlers prüfen (Fremdlicht?)",
     "Druckwächter zurücksetzen (Kap. 27.3.2)",
     "Kontakt Flammenfühler und Stecker am Feuerungsautomat prüfen, ggf. tauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6C 519",
    "titel": "Kein Flammenabriss bei Nachbelüftung",
    "ursache": [
     "Während der Nachbelüftung ging das Flammensignal nicht aus"
    ],
    "abhilfe": [
     "Stecker Magnetventil 1. Stufe am Feuerungsautomat abziehen und im Menü Monitor prüfen, ob ein Flammensignal erkannt wird",
     "Wenn ja: Magnetventil 1. Stufe oder Flammenfühler austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6L 512",
    "titel": "Flammenabriss in der Sicherheitszeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Sicherheitszeit aus"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6L 513",
    "titel": "Flammenabriss in der Nachzündzeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Nachzündzeit aus"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6L 517",
    "titel": "Flammenabriss im Betrieb 1. Stufe",
    "ursache": [
     "Das Flammensignal ging im Betrieb der 1. Stufe aus"
    ],
    "abhilfe": [
     "Betriebsbedingungen im Aufstellraum prüfen (Temperatur, Anschlussspannung)",
     "Ggf. Brennermotor abkühlen lassen"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6L 553",
    "titel": "Zu viele Flammenabrisse",
    "ursache": [
     "15 Flammenabrisse direkt hintereinander"
    ],
    "abhilfe": [
     "Maßnahmen wie bei 6L 672 und 6U 597"
    ],
    "hinweis": "Entstörung nur über die Taste reset am Feuerungsautomat. Verriegelnd (V)."
   },
   {
    "code": "6L 670",
    "titel": "Flammenabriss in der Sicherheitszeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Sicherheitszeit aus"
    ],
    "abhilfe": [
     "Maßnahmen wie bei 6L 672"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6L 671",
    "titel": "Flammenabriss in der Nachzündzeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Nachzündzeit aus"
    ],
    "abhilfe": [
     "Maßnahmen wie bei 6L 672"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6L 672",
    "titel": "Flammenabriss im Betrieb 1. Stufe",
    "ursache": [
     "Das Flammensignal ging im Betrieb der 1. Stufe aus"
    ],
    "abhilfe": [
     "Zuluft-/Abgasweg auf Blockierung prüfen",
     "Druckwächter zurücksetzen (Kap. 27.3.2)",
     "Heizkessel auf Verschmutzung prüfen",
     "Störungsspeicher der blockierenden Störungen auslesen",
     "Ölversorgung prüfen",
     "Flammensignal und Flammenfühler prüfen",
     "Brennereinstellung und Brennerdüsen prüfen",
     "Ölabschlussventil des Ölvorwärmers prüfen",
     "Mischsystem prüfen",
     "Raumluftunabhängig: CO2/CO in der Zuluft messen, Abgassystem ggf. abdichten"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6U 511",
    "titel": "Keine Flamme in der Sicherheitszeit",
    "ursache": [
     "Innerhalb der Sicherheitszeit wurde kein Flammensignal erkannt"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6U 597",
    "titel": "Keine Flamme in der Sicherheitszeit",
    "ursache": [
     "Innerhalb der Sicherheitszeit kein Flammensignal",
     "Druckwächter hat ausgelöst",
     "Abgas-/Zuluftweg blockiert",
     "Fehlerhafte Ölversorgung",
     "Fehlerhafte Brennereinstellung oder Brennerkomponenten"
    ],
    "abhilfe": [
     "Prüfen, ob der Druckwächter am Brenner ausgelöst hat",
     "Zuluftansaug-/Abgasaustrittsöffnungen und Abgas-/Zuluftweg auf Blockierung prüfen",
     "Betriebsbedingungen im Aufstellraum prüfen (Temperatur, Anschlussspannung)",
     "Heizkessel auf Verschmutzung prüfen",
     "Ölversorgung prüfen",
     "Flammensignal über die Bedieneinheit prüfen",
     "Flammenfühler auf Verschmutzung prüfen",
     "Zündung per Funktions-/Relaistest prüfen",
     "Abstand und Zustand der Zündelektroden prüfen",
     "Brennereinstellung laut Einstelltabelle prüfen",
     "Brennerdüsen prüfen, ggf. tauschen",
     "Ölabschlussventil des Ölvorwärmers prüfen",
     "Mischsystem prüfen, ggf. reinigen",
     "Magnetventil prüfen, ggf. tauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6Y 510",
    "titel": "Fremdlicht bei Vorbelüftung",
    "ursache": [
     "Während der Vorbelüftung wurde ein Flammensignal erkannt"
    ],
    "abhilfe": [
     "Position des Flammenfühlers prüfen (Fremdlicht?)",
     "Flammenfühler abziehen, abdunkeln, Startversuch: kommt wieder 6Y 510, Flammenfühler tauschen",
     "Magnetventil prüfen",
     "Kontakt Flammenfühler/Stecker prüfen, ggf. Feuerungsautomat tauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "7A 550",
    "titel": "Unterspannung",
    "ursache": [
     "Die Netzspannung ist zu niedrig"
    ],
    "abhilfe": [
     "Ggf. Spannungsversorgung prüfen"
    ],
    "hinweis": "Feuerungsautomat startet, sobald die Netzspannung ausreicht. Blockierend (B)."
   },
   {
    "code": "7A 551",
    "titel": "Spannungsunterbrechung",
    "ursache": [
     "Die Netzspannung war kurz unterbrochen"
    ],
    "hinweis": "Keine Maßnahme nötig. Blockierend (B)."
   },
   {
    "code": "7P 549",
    "titel": "Sicherheitskette offen",
    "ursache": [
     "Das Sicherheitsorgan an Klemme 17/18 oder die Überlaufsicherung der Neutralisationseinrichtung hat angesprochen"
    ],
    "abhilfe": [
     "Abgasweg, Siphon und Neutralisationseinrichtung auf Verstopfung prüfen",
     "Zuluft-/Abgasweg auf Blockierung prüfen",
     "Sicherheitsorgan prüfen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "8Y 583",
    "titel": "Externe Verriegelung",
    "ursache": [
     "Umschaltmodul: Festbrennstoffkessel ist in Betrieb"
    ],
    "hinweis": "Keine Störung, sondern Sperre des Öl-/Gaskessels. Blockierend (B)."
   },
   {
    "code": "9Y 500",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Keine Spannung am Sicherheitsrelais"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "9Y 501",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Sicherheitsrelais hängt"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "9Y 502",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Keine Spannung am Brennstoffrelais 1"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "9Y 503",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Brennstoffrelais 1 hängt"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "A01 800",
    "titel": "Außentemperaturfühler defekt",
    "ursache": [
     "Temperaturfühler falsch angeschlossen oder angebracht",
     "Bruch oder Kurzschluss der Fühlerleitung",
     "Temperaturfühler defekt"
    ],
    "abhilfe": [
     "Fühleranschluss, Fühlerleitung und Anbringung prüfen",
     "Widerstandswert mit Fühlerkennlinie vergleichen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "A01 808",
    "titel": "Warmwasserfühler 1 defekt",
    "ursache": [
     "Temperaturfühler falsch angeschlossen oder angebracht",
     "Bruch oder Kurzschluss der Fühlerleitung",
     "Temperaturfühler defekt"
    ],
    "abhilfe": [
     "Fühleranschluss, Fühlerleitung und Anbringung am Speicher prüfen",
     "Widerstandswert mit Fühlerkennlinie vergleichen"
    ],
    "hinweis": "Ggf. Warmwasserfunktion deaktivieren. Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "A01 810",
    "titel": "Warmwasser bleibt kalt",
    "ursache": [
     "Ständige Zapfung oder Leckage",
     "Temperaturfühler falsch angeschlossen/angebracht oder defekt",
     "Bruch oder Kurzschluss der Fühlerleitung",
     "Speicherladepumpe falsch angeschlossen oder defekt"
    ],
    "abhilfe": [
     "Leckage beseitigen",
     "Fühleranschluss, Leitung und Anbringung prüfen",
     "Widerstandswert mit Fühlerkennlinie vergleichen",
     "Speicherladepumpe per Funktionstest prüfen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "A01 845",
    "titel": "Hydraulische Konfiguration nicht unterstützt",
    "ursache": [
     "Der Wärmeerzeuger unterstützt die eingestellte Hydraulik nicht (z. B. mehr Pumpenausgänge nötig als vorhanden)"
    ],
    "abhilfe": [
     "Warmwasser bzw. Heizkreis 1 auf Modul konfigurieren oder deinstallieren",
     "Systempumpe auf „Keine“ stellen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "AD1 818",
    "titel": "Wärmeerzeuger bleibt kalt",
    "ursache": [
     "Kessel bleibt trotz Brenner an eine bestimmte Zeit unter der Pumpenlogiktemperatur"
    ],
    "abhilfe": [
     "Anlagenauslegung und Pumpenparameter in der Bedieneinheit prüfen bzw. korrigieren",
     "Rückschlagventil prüfen, ggf. nachrüsten",
     "Schwerkraftbremsen in Arbeitsstellung?"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "AD1 819",
    "titel": "Ölvorwärmer Dauersignal",
    "ursache": [
     "Freigabesignal vom Ölvorwärmer, obwohl er ausgeschaltet ist"
    ],
    "abhilfe": [
     "Ölvorwärmer austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "AD1 820",
    "titel": "Öl zu kalt",
    "ursache": [
     "Der Ölvorwärmer meldet nicht rechtzeitig, dass das Öl Betriebstemperatur hat"
    ],
    "abhilfe": [
     "Verbindungsleitung zum Ölvorwärmer prüfen",
     "Ölvorwärmer austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "EE",
    "titel": "Interne Störung",
    "ursache": [
     "Interne Störung des Feuerungsautomaten"
    ],
    "abhilfe": [
     "Entstörtaste am Feuerungsautomaten drücken",
     "Tritt sie öfter auf: Bosch-Service mit Fehlercode kontaktieren"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "LL 571",
    "titel": "Zu viele Wiederanläufe trotz Entriegelung",
    "ursache": [
     "15 Wiederanläufe direkt hintereinander, das Problem bestand nach den Entriegelungen weiter"
    ],
    "abhilfe": [
     "Problem beseitigen"
    ],
    "hinweis": "Entstörung nur über die Entstörtaste am Feuerungsautomat. Verriegelnd (V)."
   },
   {
    "code": "H08 1018",
    "titel": "Servicezeit abgelaufen",
    "ursache": [
     "Das eingestellte Wartungsdatum ist erreicht"
    ],
    "abhilfe": [
     "Wartung durchführen"
    ],
    "hinweis": "Serviceanzeige (Tab. 25)."
   }
  ]
 },
 "eta-epe-7": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "oekofen-pellematic-condens-10": {
  "quelle": {
   "titel": "ÖkoFEN Übersicht der Warn- und Störungsmeldungen PELLETRONIC Touch (PE781DE), Kap. 1 Pellematic",
   "url": "https://download.oekofen.info/manuals/Energiemanagement/Fachmann/Deutsch/PL_BA_DE_Touch_St%C3%B6rungsmeldungen_aktuell.pdf"
  },
  "stand": "gültig ab 10/2026",
  "hinweis": "Gilt für Pellematic-Kessel mit Regelung PELLETRONIC Touch. „Betreiber:“ = Maßnahme, die der Anlagenbetreiber selbst durchführen darf. FB = Fühlerbruch, KS = Kurzschluss.",
  "codes": [
   {
    "code": "1001",
    "titel": "HK1 Vorlauf FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "1002",
    "titel": "WW1 Ein Fühler FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "1003",
    "titel": "Außenfühler FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "1004",
    "titel": "Kesselfühler FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)",
     "Netzspannung fällt unter 195V",
     "Sicherung F2 defekt"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)",
     "Netzspannung fällt unter 195V → Elektroinstallation prüfen",
     "Sicherung F2 defekt → Sicherung tauschen"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "1008",
    "titel": "TPO1 FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "1009",
    "titel": "TPM1 FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "1010",
    "titel": "Kollektor FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Verkabelung prüfen und ggf. korrigieren",
     "Fühler defekt → Widerstandswert messen (1k Ω bei 0 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich"
    ],
    "hinweis": "Beschreibung: Kollektorfühlerbruch, Messkreis Kollektorfühler (X15) ist offen · Lösungstabelle 2 (Kollektorfühler (Fehler 1010, 2010, 3010))"
   },
   {
    "code": "1011",
    "titel": "Speicher Unten1 FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "1012",
    "titel": "Vorlauf Ertrag1 FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "1013",
    "titel": "Ruecklauf Ertrag1 FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "1014",
    "titel": "Best Kesselfühler1 FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "1017",
    "titel": "Kaskade Ein Fühler FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "1018",
    "titel": "Kaskade Aus Fühler FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "1019",
    "titel": "Zirkulation RL1 FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "1020",
    "titel": "WW1 Aus Fühler FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "2001",
    "titel": "HK1 Vorlauf KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "2002",
    "titel": "WW1 Ein Fühler KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "2003",
    "titel": "Außenfühler KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "2004",
    "titel": "Kesselfühler KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "2008",
    "titel": "TPO1 KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "2009",
    "titel": "TPM1 KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "2010",
    "titel": "Kollektor KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (1k Ω bei 0 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen"
    ],
    "hinweis": "Beschreibung: Messkreis Kollektorfühler (X15) ist kurzgeschlossen · Lösungstabelle 2 (Kollektorfühler (Fehler 1010, 2010, 3010))"
   },
   {
    "code": "2011",
    "titel": "Speicher Unten1 KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "2012",
    "titel": "Vorlauf Ertrag1 KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "2013",
    "titel": "Ruecklauf Ertrag 1 KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "2014",
    "titel": "Best Kesselfühler 1 KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "2017",
    "titel": "Kaskade Ein Fühler KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "2018",
    "titel": "Kaskade Aus Fühler KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "2019",
    "titel": "Ruecklauf Ertrag1 KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "2020",
    "titel": "WW1 Aus Fühler KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "3001",
    "titel": "HK1 Vorlauf",
    "ursache": [
     "Eingang am Heizkreisregler defekt"
    ],
    "abhilfe": [
     "Eingang am Heizkreisregler defekt → Heizkreisregler tauschen"
    ],
    "hinweis": "Beschreibung: Eingang defekt · Lösungstabelle 1c (Fühler KTY2K - Heizkreisregler (Fehler 3001 bis 3020) – andere Fehler)"
   },
   {
    "code": "3002",
    "titel": "WW1 Ein Fühler",
    "ursache": [
     "Eingang am Heizkreisregler defekt"
    ],
    "abhilfe": [
     "Eingang am Heizkreisregler defekt → Heizkreisregler tauschen"
    ],
    "hinweis": "Beschreibung: Eingang defekt · Lösungstabelle 1c (Fühler KTY2K - Heizkreisregler (Fehler 3001 bis 3020) – andere Fehler)"
   },
   {
    "code": "3003",
    "titel": "Außenfühler",
    "ursache": [
     "Eingang am Heizkreisregler defekt"
    ],
    "abhilfe": [
     "Eingang am Heizkreisregler defekt → Heizkreisregler tauschen"
    ],
    "hinweis": "Beschreibung: Eingang defekt · Lösungstabelle 1c (Fühler KTY2K - Heizkreisregler (Fehler 3001 bis 3020) – andere Fehler)"
   },
   {
    "code": "3004",
    "titel": "Kesselfühler",
    "ursache": [
     "Eingang am Heizkreisregler defekt"
    ],
    "abhilfe": [
     "Eingang am Heizkreisregler defekt → Heizkreisregler tauschen"
    ],
    "hinweis": "Beschreibung: Eingang defekt · Lösungstabelle 1c (Fühler KTY2K - Heizkreisregler (Fehler 3001 bis 3020) – andere Fehler)"
   },
   {
    "code": "3008",
    "titel": "TPO1",
    "ursache": [
     "Eingang am Heizkreisregler defekt"
    ],
    "abhilfe": [
     "Eingang am Heizkreisregler defekt → Heizkreisregler tauschen"
    ],
    "hinweis": "Beschreibung: Eingang defekt · Lösungstabelle 1c (Fühler KTY2K - Heizkreisregler (Fehler 3001 bis 3020) – andere Fehler)"
   },
   {
    "code": "3009",
    "titel": "TPM1",
    "ursache": [
     "Eingang am Heizkreisregler defekt"
    ],
    "abhilfe": [
     "Eingang am Heizkreisregler defekt → Heizkreisregler tauschen"
    ],
    "hinweis": "Beschreibung: Eingang defekt · Lösungstabelle 1c (Fühler KTY2K - Heizkreisregler (Fehler 3001 bis 3020) – andere Fehler)"
   },
   {
    "code": "3010",
    "titel": "Kollektor-Fühlereingang",
    "ursache": [
     "Eingang am Heizkreisregler defekt"
    ],
    "abhilfe": [
     "Eingang am Heizkreisregler defekt → Eingang am Heizkreisregler tauschen, Heizkreisregler tauschen"
    ],
    "hinweis": "Beschreibung: Fühlereingang X15 am Heizkreisregler defekt · Lösungstabelle 2 (Kollektorfühler (Fehler 1010, 2010, 3010))"
   },
   {
    "code": "3011",
    "titel": "Speicher Unten1",
    "ursache": [
     "Eingang am Heizkreisregler defekt"
    ],
    "abhilfe": [
     "Eingang am Heizkreisregler defekt → Heizkreisregler tauschen"
    ],
    "hinweis": "Beschreibung: Eingang defekt · Lösungstabelle 1c (Fühler KTY2K - Heizkreisregler (Fehler 3001 bis 3020) – andere Fehler)"
   },
   {
    "code": "3012",
    "titel": "Vorlauf Ertrag1",
    "ursache": [
     "Eingang am Heizkreisregler defekt"
    ],
    "abhilfe": [
     "Eingang am Heizkreisregler defekt → Heizkreisregler tauschen"
    ],
    "hinweis": "Beschreibung: Eingang defekt · Lösungstabelle 1c (Fühler KTY2K - Heizkreisregler (Fehler 3001 bis 3020) – andere Fehler)"
   },
   {
    "code": "3013",
    "titel": "Ruecklauf Ertrag1",
    "ursache": [
     "Eingang am Heizkreisregler defekt"
    ],
    "abhilfe": [
     "Eingang am Heizkreisregler defekt → Heizkreisregler tauschen"
    ],
    "hinweis": "Beschreibung: Eingang defekt · Lösungstabelle 1c (Fühler KTY2K - Heizkreisregler (Fehler 3001 bis 3020) – andere Fehler)"
   },
   {
    "code": "3014",
    "titel": "Best Kesselfühler1",
    "ursache": [
     "Eingang am Heizkreisregler defekt"
    ],
    "abhilfe": [
     "Eingang am Heizkreisregler defekt → Heizkreisregler tauschen"
    ],
    "hinweis": "Beschreibung: Eingang defekt · Lösungstabelle 1c (Fühler KTY2K - Heizkreisregler (Fehler 3001 bis 3020) – andere Fehler)"
   },
   {
    "code": "3017",
    "titel": "Kaskade Ein Fühler",
    "ursache": [
     "Eingang am Heizkreisregler defekt"
    ],
    "abhilfe": [
     "Eingang am Heizkreisregler defekt → Heizkreisregler tauschen"
    ],
    "hinweis": "Beschreibung: Eingang defekt · Lösungstabelle 1c (Fühler KTY2K - Heizkreisregler (Fehler 3001 bis 3020) – andere Fehler)"
   },
   {
    "code": "3018",
    "titel": "Kaskade Aus Fühler",
    "ursache": [
     "Eingang am Heizkreisregler defekt"
    ],
    "abhilfe": [
     "Eingang am Heizkreisregler defekt → Heizkreisregler tauschen"
    ],
    "hinweis": "Beschreibung: Eingang defekt · Lösungstabelle 1c (Fühler KTY2K - Heizkreisregler (Fehler 3001 bis 3020) – andere Fehler)"
   },
   {
    "code": "3019",
    "titel": "Zirkulation RL1",
    "ursache": [
     "Eingang am Heizkreisregler defekt"
    ],
    "abhilfe": [
     "Eingang am Heizkreisregler defekt → Heizkreisregler tauschen"
    ],
    "hinweis": "Beschreibung: Eingang defekt · Lösungstabelle 1c (Fühler KTY2K - Heizkreisregler (Fehler 3001 bis 3020) – andere Fehler)"
   },
   {
    "code": "3020",
    "titel": "WW1 Aus Fühler",
    "ursache": [
     "Eingang am Heizkreisregler defekt"
    ],
    "abhilfe": [
     "Eingang am Heizkreisregler defekt → Heizkreisregler tauschen"
    ],
    "hinweis": "Beschreibung: Eingang defekt · Lösungstabelle 1c (Fühler KTY2K - Heizkreisregler (Fehler 3001 bis 3020) – andere Fehler)"
   },
   {
    "code": "4005",
    "titel": "Heizkreisregler BUS",
    "ursache": [
     "Verdrahtungsfehler",
     "keine Spannungsversorgung",
     "Unterschiedliche Software-Version"
    ],
    "abhilfe": [
     "Verdrahtungsfehler → Verkabelung prüfen und korrigieren",
     "keine Spannungsversorgung → BUS-Verbindung am Heizkreisregler prüfen",
     "Unterschiedliche Software-Version → Softwareupdate der einzelnen Komponenten durchführen"
    ],
    "hinweis": "Beschreibung: Fehler in der BUS-Verbindung zwischen Heizkreisregler und Bedienteil · Lösungstabelle 3 (Bus (Fehler 4005, 4006, 4015, 4016))"
   },
   {
    "code": "4006",
    "titel": "Pellematic BUS",
    "ursache": [
     "Verdrahtungsfehler",
     "Sicherung F2 defekt",
     "Netzspannung fällt unter 195V",
     "Ein Folgekessel hat keine Netz-Spannungsversorgung"
    ],
    "abhilfe": [
     "Verdrahtungsfehler → Verkabelung prüfen und korrigieren",
     "Sicherung F2 defekt → Sicherung F2 tauschen",
     "Netzspannung fällt unter 195V → Elektroinstallation prüfen",
     "Ein Folgekessel hat keine Netz-Spannungsversorgung → Netz-Spannungsversorgung prüfen und ggf. herstellen"
    ],
    "hinweis": "Beschreibung: Fehler in der BUS-Verbindung zwischen Kesselsteuerung und Bedienteil · Lösungstabelle 3 (Bus (Fehler 4005, 4006, 4015, 4016))"
   },
   {
    "code": "4007",
    "titel": "Fernbedienung BUS",
    "ursache": [
     "Verdrahtungsfehler",
     "keine Spannungsversorgung",
     "Unterschiedliche Software-Version"
    ],
    "abhilfe": [
     "Verdrahtungsfehler → Verkabelung prüfen und korrigieren",
     "keine Spannungsversorgung → Prüfen Sie die Software-Version des Bedienteils und der Kesselsteuerung",
     "Unterschiedliche Software-Version → Softwareupdate der einzelnen Komponenten durchführen"
    ],
    "hinweis": "Beschreibung: Fehler in der BUS-Verbindung zwischen Heizkreisregler und Bedienteil · Lösungstabelle 3a (Funk (Fehler 4007, 4021, 4023, 4024, 4025))"
   },
   {
    "code": "4015",
    "titel": "Fernbed Touch BUS",
    "ursache": [
     "Verdrahtungsfehler",
     "nicht kompatible Sofware-Version"
    ],
    "abhilfe": [
     "Verdrahtungsfehler → Verkabelung prüfen und korrigieren",
     "nicht kompatible Sofware-Version → Prüfen Sie die Software-Version des Bedienteils und der Kesselsteuerung"
    ],
    "hinweis": "Beschreibung: Fehler in der BUS-Verbindung zwischen Bedienteil und Touch-Fernbedienung · Lösungstabelle 3 (Bus (Fehler 4005, 4006, 4015, 4016))"
   },
   {
    "code": "4016",
    "titel": "Master BUS",
    "ursache": [
     "Verdrahtungsfehler"
    ],
    "abhilfe": [
     "Verdrahtungsfehler → Verkabelung prüfen und korrigieren"
    ],
    "hinweis": "Beschreibung: Fehler in der BUS-Verbindung zum Master-Bedienteil · Lösungstabelle 3 (Bus (Fehler 4005, 4006, 4015, 4016))"
   },
   {
    "code": "4021",
    "titel": "Funk-Fernbedienung - kein Signal",
    "ursache": [
     "Akku leer",
     "Funk-Fernbedienung außerhalb Reichweite",
     "Funk-Fernbedienung defekt"
    ],
    "abhilfe": [
     "Akku leer → Akku über USB-Anschluss aufladen",
     "Funk-Fernbedienung außerhalb Reichweite → Funk-Fernbedienung näher zum Funk-Empfänger platzieren",
     "Funk-Fernbedienung defekt → Funk-Fernbedienung tauschen"
    ],
    "hinweis": "Beschreibung: Funk-Fernbedienung liefert kein Signal. · Lösungstabelle 3a (Funk (Fehler 4007, 4021, 4023, 4024, 4025))"
   },
   {
    "code": "4022",
    "titel": "Externer Fehler KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "4023",
    "titel": "Funk-Fernbedienungsempfänger",
    "ursache": [
     "Funk-Fernbedienungsempfänger hat keine Kabelverbindung zum Touch-Bedienteil",
     "Funk-Fernbedienungsempfänger defekt"
    ],
    "abhilfe": [
     "Funk-Fernbedienungsempfänger hat keine Kabelverbindung zum Touch-Bedienteil → Verbindung kontrollieren / herstellen",
     "Funk-Fernbedienungsempfänger defekt → Funk-Fernbedienungsempfänger tauschen"
    ],
    "hinweis": "Beschreibung: Funk-Fernbedienungsempfänger hat keine Kabelverbindung zum Touch-Bedienteil · Lösungstabelle 3a (Funk (Fehler 4007, 4021, 4023, 4024, 4025))"
   },
   {
    "code": "4024",
    "titel": "Externer Sensor HK",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Verdrahtungsfehler",
     "Eingang der Kesselsteuerung defekt",
     "Eingang des Touch-Bedienteils defekt"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Fühler tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Verdrahtungsfehler → Verkabelung prüfen und korrigieren",
     "Eingang der Kesselsteuerung defekt → Kesselsteuerung tauschen",
     "Eingang des Touch-Bedienteils defekt → Touch-Bedienteil tauschen"
    ],
    "hinweis": "Beschreibung: Funk-Fernbedienungsempfänger hat keine Kabelverbindung zum Touch-Bedienteil · Lösungstabelle 3a (Funk (Fehler 4007, 4021, 4023, 4024, 4025))"
   },
   {
    "code": "4025",
    "titel": "Funk-Fernbedienung - Batteriewarnung",
    "ursache": [
     "Der Ladestand des Akkus ist gering"
    ],
    "abhilfe": [
     "Der Ladestand des Akkus ist gering → Akku über USB-Anschluss aufladen"
    ],
    "hinweis": "Lösungstabelle 3a (Funk (Fehler 4007, 4021, 4023, 4024, 4025))"
   },
   {
    "code": "5000",
    "titel": "PE1 Reservefühler1 FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Die Eingänge R1 und R2 an der Kesselsteuerung können optional als Pufferfühler, Raumsensor, Vorlauffühler und Warmwasserfühler verwendet sein. · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "5001",
    "titel": "PE1 Reservefühler1 KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Die Eingänge R1 und R2 an der Kesselsteuerung können optional als Pufferfühler, Raumsensor, Vorlauffühler und Warmwasserfühler verwendet sein. · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "5002",
    "titel": "PE1 Reservefühler2 FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Die Eingänge R1 und R2 an der Kesselsteuerung können optional als Pufferfühler, Raumsensor, Vorlauffühler und Warmwasserfühler verwendet sein. · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "5003",
    "titel": "PE1 Reservefühler2 KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Die Eingänge R1 und R2 an der Kesselsteuerung können optional als Pufferfühler, Raumsensor, Vorlauffühler und Warmwasserfühler verwendet sein. · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "5004",
    "titel": "PE1 Außenfühler FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "5005",
    "titel": "PE1 Außenfühler KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "5006",
    "titel": "PE1 Kesselfühler FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler anstecken, Stecker prüfen",
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (> 130 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers ist offen · Lösungstabelle 1a (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 1001 bis 1020 und 5000 bis 5007) –)"
   },
   {
    "code": "5007",
    "titel": "PE1 Kesselfühler KS",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)"
    ],
    "abhilfe": [
     "Fühler defekt → Widerstandswert messen (2k Ω bei 25 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur unterhalb Messbereich (< -10 °C)"
    ],
    "hinweis": "Beschreibung: Der Messkreis des Fühlers hat einen Kurzschluss · Lösungstabelle 1b (Fühler KTY2K - Heizkreisregler + Kesselsteuerung (Fehler 2001 bis 2020 und 5000 bis 5007) –)"
   },
   {
    "code": "5008",
    "titel": "PE Abgasfühler FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)",
     "Messeingang defekt"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler am Eingang anstecken",
     "Fühler defekt → Fühler messen (ca. 5 mV bei 125 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (max. 1100 °C)",
     "Messeingang defekt → Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Abgasfühlerbruch, Messkreis Abgasfühler ist offen – Eingang RGF · Lösungstabelle 4 (Flammraumfühler (Fehler 5008, 5010))"
   },
   {
    "code": "5010",
    "titel": "PE Flammraumfühler FB",
    "ursache": [
     "Fühler nicht angesteckt",
     "Fühler defekt",
     "Fühlerkabel defekt",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C)",
     "Eingang der Kesselsteuerung defekt"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt → Fühler am Eingang anstecken",
     "Fühler defekt → Fühler messen (ca. 5 mV bei 125 °C) ggf. tauschen",
     "Fühlerkabel defekt → Fühler tauschen",
     "Fühlertemperatur außerhalb des Messbereichs (-10 °C bis 130 °C) → Fühlertemperatur oberhalb Messbereich (max. 1100 °C)",
     "Eingang der Kesselsteuerung defekt → Kesselsteuerung tauschen Speichern Sie die Logfiles mittels USB-Stick am Touch-Bedienteil für genauere Analysen."
    ],
    "hinweis": "Beschreibung: Flammraumtemperaturfühlerbruch, Messkreis Flammraumtemperaturfühler ist offen – Eingang FRT · Lösungstabelle 4 (Flammraumfühler (Fehler 5008, 5010))"
   },
   {
    "code": "5012",
    "titel": "PE Unterdruckmessdose FB",
    "ursache": [
     "Fühler defekt",
     "kein Signal",
     "falsches Signal"
    ],
    "abhilfe": [
     "Fühler defekt → Unterdruckmessdose oder Signalkabel tauschen",
     "kein Signal → Unterdruckmessdose tauschen",
     "falsches Signal → Polarität und Signal am Eingang der Kesselsteuerung prüfen"
    ],
    "hinweis": "Beschreibung: Messkreis der Unterdruckmessung offen · Lösungstabelle 5 (Unterdruckmessdose (Fehler 5012, 5013, 5041, 5042))"
   },
   {
    "code": "5013",
    "titel": "PE Unterdruckmessdose KS",
    "ursache": [
     "Fühler defekt",
     "Signal zu hoch",
     "falsches Signal"
    ],
    "abhilfe": [
     "Fühler defekt → Unterdruckmessdose oder Signalkabel tauschen",
     "Signal zu hoch → Signal über 10V",
     "falsches Signal → Polarität und Signal am Eingang der Kesselsteuerung prüfen"
    ],
    "hinweis": "Beschreibung: Messkreis der Unterdruckmessung hat einen Kurzschluss · Lösungstabelle 5 (Unterdruckmessdose (Fehler 5012, 5013, 5041, 5042))"
   },
   {
    "code": "5014",
    "titel": "PE Analogeingang 1/2 FB",
    "ursache": [
     "falsches Signal",
     "Fühler defekt",
     "Wiegesystem ist aktiv (Eingang AE2)",
     "Wiegesystem nicht angeschlossen",
     "Bei geschlossenem Messkreis am Eingang AK wurde Lernen durchgeführt (nur bei FA CP021D)."
    ],
    "abhilfe": [
     "falsches Signal → Polarität und Signal am Eingang der Kesselsteuerung prüfen",
     "Fühler defekt → Unterdruckmessdose oder Signalkabel tauschen",
     "Wiegesystem ist aktiv (Eingang AE2) → Einstellungen prüfen im Menü Pellematic - Füllstand",
     "Wiegesystem nicht angeschlossen → Stecker vom Wiegesystem anschließen und Lernen durchführen",
     "Bei geschlossenem Messkreis am Eingang AK wurde Lernen durchgeführt (nur bei FA CP021D). → Lernen nur durchführen wenn der Messkreis am Eingang AK offen ist."
    ],
    "hinweis": "Beschreibung: Analoger Eingang 1 / 2 Fühlerbruch, Messkreis vom analogen Eingang offen – Eingang AE1/AE2 · Lösungstabelle 6 (Analogeingang (Fehler 5014, 5016))"
   },
   {
    "code": "5016",
    "titel": "PE Analogeingang 1/2 FB",
    "ursache": [
     "falsches Signal",
     "Fühler defekt",
     "Wiegesystem ist aktiv (Eingang AE2)",
     "Wiegesystem nicht angeschlossen",
     "Bei geschlossenem Messkreis am Eingang AK wurde Lernen durchgeführt (nur bei FA CP021D)."
    ],
    "abhilfe": [
     "falsches Signal → Polarität und Signal am Eingang der Kesselsteuerung prüfen",
     "Fühler defekt → Unterdruckmessdose oder Signalkabel tauschen",
     "Wiegesystem ist aktiv (Eingang AE2) → Einstellungen prüfen im Menü Pellematic - Füllstand",
     "Wiegesystem nicht angeschlossen → Stecker vom Wiegesystem anschließen und Lernen durchführen",
     "Bei geschlossenem Messkreis am Eingang AK wurde Lernen durchgeführt (nur bei FA CP021D). → Lernen nur durchführen wenn der Messkreis am Eingang AK offen ist."
    ],
    "hinweis": "Beschreibung: Analoger Eingang 1 / 2 Fühlerbruch, Messkreis vom analogen Eingang offen – Eingang AE1/AE2 · Lösungstabelle 6 (Analogeingang (Fehler 5014, 5016))"
   },
   {
    "code": "5018",
    "titel": "PE Motor Turbine",
    "ursache": [
     "Motor/Pumpe/Gebläse defekt",
     "Überhöhte Stromaufnahme"
    ],
    "abhilfe": [
     "Motor/Pumpe/Gebläse defekt → Motor/Pumpe/Gebläse tauschen",
     "Überhöhte Stromaufnahme → eingestellte Grenzwerte im Menü Ausgänge prüfen"
    ],
    "hinweis": "Beschreibung: Störungen am Ausgang · Lösungstabelle 8 (Motor). Erscheint nur, wenn in der Codeebene im Menü Pellematic → Ausgänge die Stromschwellen aktiviert sind"
   },
   {
    "code": "5019",
    "titel": "PE Glühstab",
    "ursache": [
     "Motor/Pumpe/Gebläse defekt",
     "Überhöhte Stromaufnahme"
    ],
    "abhilfe": [
     "Motor/Pumpe/Gebläse defekt → Motor/Pumpe/Gebläse tauschen",
     "Überhöhte Stromaufnahme → eingestellte Grenzwerte im Menü Ausgänge prüfen"
    ],
    "hinweis": "Beschreibung: Störungen am Ausgang · Lösungstabelle 8 (Motor). Erscheint nur, wenn in der Codeebene im Menü Pellematic → Ausgänge die Stromschwellen aktiviert sind"
   },
   {
    "code": "5020",
    "titel": "PE Motor Aschebox (Ausgang AV)",
    "ursache": [
     "Motor/Pumpe/Gebläse defekt",
     "Überhöhte Stromaufnahme"
    ],
    "abhilfe": [
     "Motor/Pumpe/Gebläse defekt → Motor/Pumpe/Gebläse tauschen",
     "Überhöhte Stromaufnahme → eingestellte Grenzwerte im Menü Ausgänge prüfen"
    ],
    "hinweis": "Beschreibung: Störungen am Ausgang · Lösungstabelle 8 (Motor). Erscheint nur, wenn in der Codeebene im Menü Pellematic → Ausgänge die Stromschwellen aktiviert sind"
   },
   {
    "code": "5021",
    "titel": "PE Motor RES1",
    "ursache": [
     "Motor/Pumpe/Gebläse defekt",
     "Überhöhte Stromaufnahme"
    ],
    "abhilfe": [
     "Motor/Pumpe/Gebläse defekt → Motor/Pumpe/Gebläse tauschen",
     "Überhöhte Stromaufnahme → eingestellte Grenzwerte im Menü Ausgänge prüfen"
    ],
    "hinweis": "Beschreibung: Störungen am Ausgang · Lösungstabelle 8 (Motor). Erscheint nur, wenn in der Codeebene im Menü Pellematic → Ausgänge die Stromschwellen aktiviert sind"
   },
   {
    "code": "5022",
    "titel": "PE Magnetventil",
    "ursache": [
     "Motor/Pumpe/Gebläse defekt",
     "Überhöhte Stromaufnahme"
    ],
    "abhilfe": [
     "Motor/Pumpe/Gebläse defekt → Motor/Pumpe/Gebläse tauschen",
     "Überhöhte Stromaufnahme → eingestellte Grenzwerte im Menü Ausgänge prüfen"
    ],
    "hinweis": "Beschreibung: Störungen am Ausgang · Lösungstabelle 8 (Motor). Erscheint nur, wenn in der Codeebene im Menü Pellematic → Ausgänge die Stromschwellen aktiviert sind"
   },
   {
    "code": "5023",
    "titel": "PE Motor Reinigung",
    "ursache": [
     "Motor/Pumpe/Gebläse defekt",
     "Überhöhte Stromaufnahme"
    ],
    "abhilfe": [
     "Motor/Pumpe/Gebläse defekt → Motor/Pumpe/Gebläse tauschen",
     "Überhöhte Stromaufnahme → eingestellte Grenzwerte im Menü Ausgänge prüfen"
    ],
    "hinweis": "Beschreibung: Störungen am Ausgang · Lösungstabelle 8 (Motor). Erscheint nur, wenn in der Codeebene im Menü Pellematic → Ausgänge die Stromschwellen aktiviert sind"
   },
   {
    "code": "5024",
    "titel": "PE Abgasgebläse (Ausgang SZ)",
    "ursache": [
     "Motor/Pumpe/Gebläse defekt",
     "Überhöhte Stromaufnahme"
    ],
    "abhilfe": [
     "Motor/Pumpe/Gebläse defekt → Motor/Pumpe/Gebläse tauschen",
     "Überhöhte Stromaufnahme → eingestellte Grenzwerte im Menü Ausgänge prüfen"
    ],
    "hinweis": "Beschreibung: Störungen am Ausgang · Lösungstabelle 8 (Motor). Erscheint nur, wenn in der Codeebene im Menü Pellematic → Ausgänge die Stromschwellen aktiviert sind"
   },
   {
    "code": "5025",
    "titel": "PE Umwaelzpumpe (Ausgang UW)",
    "ursache": [
     "Motor/Pumpe/Gebläse defekt",
     "Überhöhte Stromaufnahme"
    ],
    "abhilfe": [
     "Motor/Pumpe/Gebläse defekt → Motor/Pumpe/Gebläse tauschen",
     "Überhöhte Stromaufnahme → eingestellte Grenzwerte im Menü Ausgänge prüfen"
    ],
    "hinweis": "Beschreibung: Störungen am Ausgang · Lösungstabelle 8 (Motor). Erscheint nur, wenn in der Codeebene im Menü Pellematic → Ausgänge die Stromschwellen aktiviert sind"
   },
   {
    "code": "5026",
    "titel": "Motor Raumentnahme1",
    "ursache": [
     "Motor ausgesteckt",
     "Thermokontakt (Klixon) hat ausgelöst",
     "Motor steckt fest",
     "Motor defekt",
     "falsche Verkabelung Motor Raumentnahme",
     "Überhöhte Stromaufnahme"
    ],
    "abhilfe": [
     "Motor ausgesteckt → Motor einstecken, Kabelverbindung prüfen",
     "Thermokontakt (Klixon) hat ausgelöst → Motor abkühlen lassen",
     "Motor steckt fest → Pellets und Staub aus Schnecke entfernen",
     "Motor defekt → Motor tauschen",
     "falsche Verkabelung Motor Raumentnahme → Verkabelung prüfen (Thermokontakt Klixon)",
     "Überhöhte Stromaufnahme → eingestellte Grenzwerte prüfen System mit Saugsonde: Prüfen Sie, ob der Kurzschlussbügel am 5-poligen Stecker vom Motor Raumentahme zwischen Pin 15 & 16 angebracht ist."
    ],
    "hinweis": "Beschreibung: Fehler am Motor Raumentnahme – Ausgang RA · Beachten Sie: Die Störungsmeldung erscheint auch bei Schneckenanlagen, wenn 4 Minuten lang keine Pellets am KAP RA (Kapazitiver Sensor am Brenner) sichtbar sind. · Lösungstabelle 9 (Motor Raumentnahme - RA1 (Fehler 5026))"
   },
   {
    "code": "5027",
    "titel": "PE Motor Res2 (Ausgang RES2)",
    "ursache": [
     "Motor/Pumpe/Gebläse defekt",
     "Überhöhte Stromaufnahme"
    ],
    "abhilfe": [
     "Motor/Pumpe/Gebläse defekt → Motor/Pumpe/Gebläse tauschen",
     "Überhöhte Stromaufnahme → eingestellte Grenzwerte im Menü Ausgänge prüfen"
    ],
    "hinweis": "Beschreibung: Störungen am Ausgang · Lösungstabelle 8 (Motor). Erscheint nur, wenn in der Codeebene im Menü Pellematic → Ausgänge die Stromschwellen aktiviert sind"
   },
   {
    "code": "5028",
    "titel": "Motor Zwischen",
    "ursache": [
     "Motor/Pumpe/Gebläse defekt",
     "Überhöhte Stromaufnahme"
    ],
    "abhilfe": [
     "Motor/Pumpe/Gebläse defekt → Motor/Pumpe/Gebläse tauschen",
     "Überhöhte Stromaufnahme → eingestellte Grenzwerte im Menü Ausgänge prüfen"
    ],
    "hinweis": "Beschreibung: Störungen am Ausgang · Lösungstabelle 8 (Motor). Erscheint nur, wenn in der Codeebene im Menü Pellematic → Ausgänge die Stromschwellen aktiviert sind"
   },
   {
    "code": "5029",
    "titel": "PE Motor Einschub (Ausgang ES)",
    "ursache": [
     "Motor/Pumpe/Gebläse defekt",
     "Überhöhte Stromaufnahme"
    ],
    "abhilfe": [
     "Motor/Pumpe/Gebläse defekt → Motor/Pumpe/Gebläse tauschen",
     "Überhöhte Stromaufnahme → eingestellte Grenzwerte im Menü Ausgänge prüfen"
    ],
    "hinweis": "Beschreibung: Störungen am Ausgang · Lösungstabelle 8 (Motor). Erscheint nur, wenn in der Codeebene im Menü Pellematic → Ausgänge die Stromschwellen aktiviert sind"
   },
   {
    "code": "5030",
    "titel": "PE Lueftergebläse (Ausgang LUFT)",
    "ursache": [
     "Motor/Pumpe/Gebläse defekt",
     "Überhöhte Stromaufnahme"
    ],
    "abhilfe": [
     "Motor/Pumpe/Gebläse defekt → Motor/Pumpe/Gebläse tauschen",
     "Überhöhte Stromaufnahme → eingestellte Grenzwerte im Menü Ausgänge prüfen"
    ],
    "hinweis": "Beschreibung: Störungen am Ausgang · Lösungstabelle 8 (Motor). Erscheint nur, wenn in der Codeebene im Menü Pellematic → Ausgänge die Stromschwellen aktiviert sind"
   },
   {
    "code": "5031",
    "titel": "PE Endschalter Kugelschleuse – nur bei Pellematic Smart, Condens und Compact",
    "ursache": [
     "Pellets Blockade",
     "Motor RES1 nicht aktiviert",
     "Endschalter defekt"
    ],
    "abhilfe": [
     "Betreiber: Prüfen Sie, ob im Pelletslagerraum Pellets vorhanden sind.",
     "Position der Kugelschleuse am Zwischenbehälter nicht erreicht (Mikroschalter schaltet nicht)",
     "Pellets Blockade → Pelletsblockade beseitigen",
     "Motor RES1 nicht aktiviert → Motor RES1 aktivieren",
     "Endschalter defekt → Verkabelung prüfen, Endschalter prüfen und ggf. tauschen"
    ],
    "hinweis": "Beschreibung: Die Endposition der Kugelschleuse wurde nach 2 Minuten nicht erkannt (Mikroschalter am Zwischenbehälter). · Lösungstabelle 17 (Kugelschleuse (nur bei Pellematic Smart, Smart XS, Condens und Compact))"
   },
   {
    "code": "5032",
    "titel": "NOT AUS",
    "ursache": [
     "Stecker Not-Aus (41 43) an der Kesselsteuerung ausgesteckt",
     "NOT–AUS-Schalter defekt"
    ],
    "abhilfe": [
     "Betreiber: Prüfen Sie, ob der Not-Aus Schalter betätigt wurde. Der Not-Aus Schalter befindet sich meist beim Eingang zum Heizraum.",
     "Stecker Not-Aus (41 43) an der Kesselsteuerung ausgesteckt → Stecker Not-Aus an der Kesselsteuerung einstecken, Kabelverbindung prüfen",
     "NOT–AUS-Schalter defekt → NOT–AUS-Schalter tauschen"
    ],
    "hinweis": "Beschreibung: Not-Aus Schalter wurde betätigt – Eingang NOT-AUS · Lösungstabelle 11 (Not-Aus / Sicherheitsthermostat (Fehler 5032, 5033))"
   },
   {
    "code": "5033",
    "titel": "Sicherheitsth - STB",
    "ursache": [
     "STB ausgesteckt",
     "STB defekt",
     "Ein Kessel im Kaskadensystem hat die Netz-Spannungsversorgung verloren",
     "Ausgangsfehler",
     "Ein 230V Ausgang ist defekt",
     "Sicherung F2 defekt"
    ],
    "abhilfe": [
     "Betreiber: Der Sicherheitstemperaturbegrenzer hat ausgelöst. Nur nach Absprache mit Ihrem Servicetechniker darf dieser zurückgesetzt werden.",
     "STB ausgesteckt → STB einstecken, Kabelverbindung prüfen",
     "STB defekt → STB tauschen",
     "Ein Kessel im Kaskadensystem hat die Netz-Spannungsversorgung verloren → prüfen Sie die Spannungsversorgung der Kesselsteuerung",
     "Ausgangsfehler → bei einem Ausgangsfehler wird auch der Fehler STB ausgelöst",
     "Ein 230V Ausgang ist defekt → 230V Ausgänge prüfen, Überprüfung mittels Strommessung durchführen",
     "Sicherung F2 defekt → Sicherung tauschen"
    ],
    "hinweis": "Beschreibung: Sicherheitstemperaturbegrenzer (STB) hat ausgelöst – Eingang STB · Lösungstabelle 11 (Not-Aus / Sicherheitsthermostat (Fehler 5032, 5033))"
   },
   {
    "code": "5034",
    "titel": "PE Zuendung",
    "ursache": [
     "Glühstab defekt",
     "Zündrohr verschmutzt",
     "Unzureichende Luftzirkulation",
     "Flammraumtemperaturfühler/Abgasfühler verschmutzt",
     "Das Zündkriterium (50 °C) bei Verwendung eines Rauchgasfühlers wurde nicht erreicht",
     "Das Zündkriterium (120 °C) bei Verwendung eines Flammraumtemperaturfühlers wurde nicht erreicht",
     "Keine Pellets am Brennteller vorhanden",
     "Pelletslagerraum leer"
    ],
    "abhilfe": [
     "Betreiber: Prüfen Sie, ob im Pelletslagerraum Pellets vorhanden sind.",
     "Betreiber: Reinigen Sie das Zündrohr und das Brennteller im Brennraum.",
     "Betreiber: Prüfen Sie ob der Flammraumtemperaturfühler nach durchgeführter Kesselreinigung wieder korrekt platziert wurde.",
     "Glühstab defekt → Widerstandswert Glühstab prüfen (<250 Ω = OK / >250 Ω = tauschen)",
     "Zündrohr verschmutzt → Zündrohr prüfen und ggf. ausbauen und reinigen",
     "Unzureichende Luftzirkulation → Lüfterklappe prüfen, Funktion Brennergebläse, Zugluft frei von Belag",
     "Flammraumtemperaturfühler/Abgasfühler verschmutzt → Flammraumtemperaturfühler/Abgasfühler prüfen",
     "Das Zündkriterium (50 °C) bei Verwendung eines Rauchgasfühlers wurde nicht erreicht → Rauchgasfühler prüfen und ggf. tauschen",
     "Das Zündkriterium (120 °C) bei Verwendung eines Flammraumtemperaturfühlers wurde nicht erreicht → Flammraumtemperaturfühler prüfen und ggf. tauschen",
     "Keine Pellets am Brennteller vorhanden → Austragungssystem vom Pelletslager bis zum Zwischenbehälter prüfen",
     "Pelletslagerraum leer → Dauereinschub nach Befüllung des Lagerraums einmalig aktivieren Speichern Sie die Logfiles mittels USB-Stick am Touch-Bedienteil für genauere Analysen."
    ],
    "hinweis": "Beschreibung: Zündkriterium wurde nach 3 Versuchen nicht erreicht. · Lösungstabelle 12 (Zündung (Fehler 5034, 5035))"
   },
   {
    "code": "5035",
    "titel": "PE Zuendung",
    "ursache": [
     "Glühstab defekt",
     "Zündrohr verschmutzt",
     "Unzureichende Luftzirkulation",
     "Flammraumtemperaturfühler/Abgasfühler verschmutzt",
     "Das Zündkriterium (50 °C) bei Verwendung eines Rauchgasfühlers wurde nicht erreicht",
     "Das Zündkriterium (120 °C) bei Verwendung eines Flammraumtemperaturfühlers wurde nicht erreicht",
     "Keine Pellets am Brennteller vorhanden",
     "Pelletslagerraum leer"
    ],
    "abhilfe": [
     "Betreiber: Prüfen Sie, ob im Pelletslagerraum Pellets vorhanden sind.",
     "Betreiber: Reinigen Sie das Zündrohr und das Brennteller im Brennraum.",
     "Betreiber: Prüfen Sie ob der Flammraumtemperaturfühler nach durchgeführter Kesselreinigung wieder korrekt platziert wurde.",
     "Glühstab defekt → Glühstab prüfen (<250 Ω = OK / >250 Ω = tauschen)",
     "Zündrohr verschmutzt → Zündrohr prüfen und ggf. ausbauen und reinigen",
     "Unzureichende Luftzirkulation → Lüfterklappe prüfen, Funktion Brennergebläse, Zugluft frei von Belag",
     "Flammraumtemperaturfühler/Abgasfühler verschmutzt → Flammraumtemperaturfühler/Abgasfühler prüfen",
     "Das Zündkriterium (50 °C) bei Verwendung eines Rauchgasfühlers wurde nicht erreicht → Rauchgasfühler prüfen und ggf. tauschen",
     "Das Zündkriterium (120 °C) bei Verwendung eines Flammraumtemperaturfühlers wurde nicht erreicht → Flammraumtemperaturfühler prüfen und ggf. tauschen",
     "Keine Pellets am Brennteller vorhanden → Austragungssystem vom Pelletslager bis zum Zwischenbehälter prüfen",
     "Pelletslagerraum leer → Dauereinschub nach Befüllung des Lagerraums einmalig aktivieren Speichern Sie die Logfiles mittels USB-Stick am Touch-Bedienteil für genauere Analysen."
    ],
    "hinweis": "Beschreibung: Zündkriterium wurde nach 3 Versuchen nicht erreicht. · Lösungstabelle 12 (Zündung (Fehler 5034, 5035))"
   },
   {
    "code": "5036",
    "titel": "PE FlammÜberwachung",
    "ursache": [
     "Brückenbildung im Zwischenbehälter",
     "Saugintervall zu hoch"
    ],
    "abhilfe": [
     "Betreiber: Prüfen Sie, ob im Pelletslagerraum Pellets vorhanden sind.",
     "Betreiber: Speichern Sie die Logfiles mittels USB-Stick am Touch-Bedienteil für genauere Analysen.",
     "Brückenbildung im Zwischenbehälter → Brückenbildung beseitigen",
     "Saugintervall zu hoch → Saugintervall verringern"
    ],
    "hinweis": "Beschreibung: Fällt die Flammraumtemperatur im Modus Leistungsbrand unter 120 °C, wird ein Überwachungszeitraum von 12 Minuten gestartet (Glühstab aktiv + erhöhter Einschub + Abgasgebläse + Luft). Steigt die Temperatur in diesem Zeitraum nicht an, wird die Störungsmeldung ausgegeben, welche 2x automatisch quittiert wird. Steigt die Temperatur nach dem dritten Versuch nicht an, erscheint die Störungsmeldung [5037]. · Lösungstabelle 13 (PE FlammÜberwachung (Fehler 5036))"
   },
   {
    "code": "5038",
    "titel": "PE BSK offen",
    "ursache": [
     "BSK ausgesteckt",
     "BSK erreicht den Endschalter AUF nicht",
     "Kein Signal obwohl Kugelhahn offen ist",
     "",
     "Motor Brandschutzklappe defekt",
     "Kugelhahn defekt",
     "Zusatztrelais VAK defekt",
     "Saugturbine nicht angesteckt"
    ],
    "abhilfe": [
     "BSK ausgesteckt → BSK einstecken, Kabelverbindung prüfen",
     "BSK erreicht den Endschalter AUF nicht → Kugelhahn auf Leichtgängigkeit prüfen",
     "Kein Signal obwohl Kugelhahn offen ist → Verkabelung prüfen, BSK prüfen Sicherheitstemperaturbegrenzer am Brenner hat aufgrund zu hoher Oberflächentemperatur ausgelöst",
     " → Oberflächentemperatur vom Brenner zu hoch",
     "Motor Brandschutzklappe defekt → Motor Brandschutzklappe prüfen",
     "Kugelhahn defekt → Kugelhahn prüfen",
     "Zusatztrelais VAK defekt → Zusatzrelais VAK prüfen, 24 Volt Versorgung messen",
     "Saugturbine nicht angesteckt → Saugturbine anstecken. 24 Volt Versorgung zu Zusatzrelais VAK messen."
    ],
    "hinweis": "Beschreibung: Die Endlage Brandschutzklappe (BSK) Auf wurde nach 150 Sekunden nicht erreicht. · Lösungstabelle 14 (Fehler Brandschutzklappe BSK (5038, 5039, 5040))"
   },
   {
    "code": "5039",
    "titel": "PE BSK geschlossen",
    "ursache": [
     "BSK ausgesteckt",
     "BSK erreicht den Endschalter ZU nicht",
     "Kein Signal obwohl Kugelhahn geschlossen ist",
     "Sicherheitstemperaturbegrenzer am Brenner hat ausgelöst",
     "Motor Brandschutzklappe defekt",
     "Kugelhahn defekt",
     "Zusatztrelais VAK defekt",
     "Saugturbine nicht angesteckt"
    ],
    "abhilfe": [
     "BSK ausgesteckt → BSK einstecken, Kabelverbindung prüfen",
     "BSK erreicht den Endschalter ZU nicht → Kugelhahn auf Leichtgängigkeit prüfen. Prüfen, ob Fremdteile das Schließen verhindern",
     "Kein Signal obwohl Kugelhahn geschlossen ist → Verkabelung prüfen, BSK prüfen",
     "Sicherheitstemperaturbegrenzer am Brenner hat ausgelöst → Der Kessel geht aufgrund zu hoher Oberflächentemperatur vom Brenner in Störungsbetrieb",
     "Motor Brandschutzklappe defekt → Motor Brandschutzklappe prüfen",
     "Kugelhahn defekt → Kugelhahn prüfen",
     "Zusatztrelais VAK defekt → Zusatzrelais VAK prüfen , 24 Volt Versorgung messen",
     "Saugturbine nicht angesteckt → Saugturbine anstecken. 24 Volt Versorgung zu Zusatzrelais VAK messen."
    ],
    "hinweis": "Beschreibung: Die Endlage Brandschutzklappe Zu wurde nach 150 Sekunden nicht erreicht. · Lösungstabelle 14 (Fehler Brandschutzklappe BSK (5038, 5039, 5040))"
   },
   {
    "code": "5040",
    "titel": "PE BSK Endschalter",
    "ursache": [
     "Beide Endschalter BSK aktiv"
    ],
    "abhilfe": [
     "Beide Endschalter BSK aktiv → BSK prüfen, Kabelverbindung prüfen, Stecker prüfen"
    ],
    "hinweis": "Beschreibung: Beide Endschalter (Eingang BSK 5-6 und Eingang BSK 3-4) der Brandschutzklappe (BSK) sind gleichzeitig geschlossen · Lösungstabelle 14 (Fehler Brandschutzklappe BSK (5038, 5039, 5040))"
   },
   {
    "code": "5041",
    "titel": "PE Unterdruck",
    "ursache": [
     "Schlauch der Unterdruckmessdose ist nicht verbunden",
     "Schlauch der Unterdruckmessdose ist verstopft",
     "Unterdruckmessdose defekt",
     "die Unterdruckmessdose defekt",
     "Verkabelung der Unterdruckmessdose falsch",
     "Unterdruck zu gering",
     "durchbürsten (nur bei PES 10 - 64).",
     "Bei Brennwertgeräten im Falle von Verunreinigungen",
     "Abgasgebläse des Kessels auf Verunreinigung prüfen und ggf. reinigen",
     "falsche Kesseleinstellungen",
     "Zu wenig Verbrennungsluft"
    ],
    "abhilfe": [
     "Betreiber: Die Kesseltür ist offen → Kesseltür zur Gänze schließen.",
     "Betreiber: Der Kessel ist verunreinigt → Führen Sie eine Kesselreinigung durch.",
     "Betreiber: Zu wenig Verbrennungsluft → Stellen Sie sicher, dass der Kessel mit ausreichend Frischluft versorgt ist.",
     "Schlauch der Unterdruckmessdose ist nicht verbunden → Schlauch verbinden",
     "Schlauch der Unterdruckmessdose ist verstopft → Schlauch lösen, Schlauch ausblasen",
     "Unterdruckmessdose defekt → Ändert sich der Wert des Unterdrucks innerhalb von 7 Minuten nicht, ist",
     "die Unterdruckmessdose defekt → Unterdruckmessdose tauschen",
     "Verkabelung der Unterdruckmessdose falsch → Verkabelung prüfen und ggf. korrigieren",
     "Unterdruck zu gering → Schlauch der Unterdruckmessdose prüfen → Lufteinlass über der Aschetür",
     "durchbürsten (nur bei PES 10 - 64). → Kesseltür auf Dichtheit prüfen, Abgasabführung des Kessels auf Verunreinigung prüfen, ggf. reinigen Brennwertwärmetauscher des Kessels auf Verunreinigung prüfen, ggf. reinigen",
     "Bei Brennwertgeräten im Falle von Verunreinigungen → Wasserzulauf bzw. Reinigungssystem prüfen",
     "Abgasgebläse des Kessels auf Verunreinigung prüfen und ggf. reinigen → Abgasgebläse des Kessels auf Funktion prüfen und ggf. tauschen",
     "falsche Kesseleinstellungen → Einstellungen im Menü Unterdruck kontrollieren Funktion der Lüfterklappe prüfen und gegebenenfalls reinigen",
     "Zu wenig Verbrennungsluft → Luftzufuhr zum Kessel prüfen Speichern Sie die Logfiles mittels USB-Stick am Touch-Bedienteil für genauere Analysen."
    ],
    "hinweis": "Beschreibung: Wird der Unterdruck im Kessel innerhalb der Fehlerzeit (60 sec.) nach 3 Versuchen nicht erreicht, erscheint die Störungsmeldung [5042]. · Lösungstabelle 5 (Unterdruckmessdose (Fehler 5012, 5013, 5041, 5042))"
   },
   {
    "code": "5042",
    "titel": "PE Unterdruck",
    "ursache": [
     "Schlauch der Unterdruckmessdose ist nicht verbunden",
     "Schlauch der Unterdruckmessdose ist verstopft",
     "Unterdruckmessdose defekt",
     "die Unterdruckmessdose defekt",
     "Verkabelung der Unterdruckmessdose falsch",
     "Unterdruck zu gering",
     "durchbürsten (nur bei PES 10 - 64).",
     "Bei Brennwertgeräten im Falle von Verunreinigungen",
     "Abgasgebläse des Kessels auf Verunreinigung prüfen und ggf. reinigen",
     "falsche Kesseleinstellungen",
     "Zu wenig Verbrennungsluft"
    ],
    "abhilfe": [
     "Betreiber: Die Kesseltür ist offen → Kesseltür zur Gänze schließen.",
     "Betreiber: Der Kessel ist verunreinigt → Führen Sie eine Kesselreinigung durch.",
     "Betreiber: Zu wenig Verbrennungsluft → Stellen Sie sicher, dass der Kessel mit ausreichend Frischluft versorgt ist.",
     "Schlauch der Unterdruckmessdose ist nicht verbunden → Schlauch verbinden",
     "Schlauch der Unterdruckmessdose ist verstopft → Schlauch lösen, Schlauch ausblasen",
     "Unterdruckmessdose defekt → Ändert sich der Wert des Unterdrucks innerhalb von 7 Minuten nicht, ist",
     "die Unterdruckmessdose defekt → Unterdruckmessdose tauschen",
     "Verkabelung der Unterdruckmessdose falsch → Verkabelung prüfen und ggf. korrigieren",
     "Unterdruck zu gering → Schlauch der Unterdruckmessdose prüfen → Lufteinlass über der Aschetür",
     "durchbürsten (nur bei PES 10 - 64). → Kesseltür auf Dichtheit prüfen, Abgasabführung des Kessels auf Verunreinigung prüfen, ggf. reinigen Brennwertwärmetauscher des Kessels auf Verunreinigung prüfen, ggf. reinigen",
     "Bei Brennwertgeräten im Falle von Verunreinigungen → Wasserzulauf bzw. Reinigungssystem prüfen",
     "Abgasgebläse des Kessels auf Verunreinigung prüfen und ggf. reinigen → Abgasgebläse des Kessels auf Funktion prüfen und ggf. tauschen",
     "falsche Kesseleinstellungen → Einstellungen im Menü Unterdruck kontrollieren Funktion der Lüfterklappe prüfen und gegebenenfalls reinigen",
     "Zu wenig Verbrennungsluft → Luftzufuhr zum Kessel prüfen Speichern Sie die Logfiles mittels USB-Stick am Touch-Bedienteil für genauere Analysen."
    ],
    "hinweis": "Beschreibung: Wird der Unterdruck im Kessel innerhalb der Fehlerzeit (60 sec.) nach 3 Versuchen nicht erreicht, erscheint die Störungsmeldung [5042]. · Lösungstabelle 5 (Unterdruckmessdose (Fehler 5012, 5013, 5041, 5042))"
   },
   {
    "code": "5044",
    "titel": "PE Aschebox entleeren",
    "ursache": [
     "Aschebehälter nahezu voll"
    ],
    "abhilfe": [
     "Betreiber: Entleeren Sie den vollen Aschebehälter und prüfen Sie den Ascheauslass am Kessel auf eventuelle Verstopfungen."
    ],
    "hinweis": "Lösungstabelle 16 (Aschebox entleeren (Fehler 5044) – Asche Warnung (Fehler 5053))"
   },
   {
    "code": "5045",
    "titel": "PE Kugelschleuse – nur bei Pellematic Smart, Condens und Compact",
    "ursache": [
     "Brückenbildung im Zwischenbehälter",
     "Staub im Zwischenbehälter",
     "Saugintervall zu hoch",
     "Kapazitiver Sensor KAP RA defekt",
     "KAP ZW defekt",
     "Kugelschleuse defekt"
    ],
    "abhilfe": [
     "Betreiber: Prüfen Sie, ob im Pelletslagerraum Pellets vorhanden sind.",
     "Brückenbildung im Zwischenbehälter → Brückenbildung beseitigen",
     "Staub im Zwischenbehälter → Zwischenbehälter prüfen, entleeren und ggf. reinigen",
     "Saugintervall zu hoch → Saugintervall verringern (Codeebene Menü Pellematic - Saugturbine - Saugintervall)",
     "Kapazitiver Sensor KAP RA defekt → Kapazitiven Sensor KAP RA tauschen",
     "KAP ZW defekt → KAP ZW tauschen",
     "Kugelschleuse defekt → Kugelschleuse tauschen Speichern Sie die Logfiles mittels USB-Stick am Touch-Bedienteil für genauere Analysen."
    ],
    "hinweis": "Beschreibung: Störungsmeldung erscheint, sobald am Eingang KAP RA für 2 Minuten keine Pellets vorhanden sind. Diese Störungsmeldung quittiert sich vier Mal bevor eine Störung ausgegeben wurde. · Lösungstabelle 17 (Kugelschleuse (nur bei Pellematic Smart, Smart XS, Condens und Compact))"
   },
   {
    "code": "5046",
    "titel": "externer Fehler",
    "ursache": [
     "Verdrahtungsfehler"
    ],
    "abhilfe": [
     "Betreiber: Prüfen Sie die Schmutzwasserpumpe (falls vorhanden) und führen Sie gegebenenfalls eine Reinigung durch.",
     "Verdrahtungsfehler → Verkabelung prüfen Der Eingang AnalogIN kann für externe Geräte mit potenzialfreiem Störmeldekontakt zur Visualisierung eines Gerätefehlers verwendet werden – z.B. Schmutzwasserpumpe bei Brennwertgeräten."
    ],
    "hinweis": "Beschreibung: Der Messkreis vom Eingang AnalogIN hat einen Kurzschluss. · Lösungstabelle 7 (externer Fehler (Fehler 5046))"
   },
   {
    "code": "5047",
    "titel": "Motor Einschub/Asche voll - nur bei Pellematic Smart",
    "ursache": [
     "Brennerschnecke oder Ascheschnecke ist blockiert",
     "Überhöhte Stromaufnahme"
    ],
    "abhilfe": [
     "Betreiber: Entleeren Sie den vollen Aschebehälter.",
     "Brennerschnecke oder Ascheschnecke ist blockiert → Leichtgängigkeit der Schnecken prüfen",
     "Überhöhte Stromaufnahme → eingestellte Grenzwerte prüfen"
    ],
    "hinweis": "Beschreibung: Der Motorstrom der Brennerschnecke/Ascheschnecke übersteigt die werksseitig eingestellte Maximalschwelle (Standard 180mA) · Lösungstabelle 10 (Motor Einschub/Asche voll (nur bei Pellematic Smart – Fehler 5047))"
   },
   {
    "code": "5048",
    "titel": "Brenngasfühler",
    "ursache": [
     "Fühler defekt",
     "Fühlerkabel defekt"
    ],
    "abhilfe": [
     "Fühler defekt → Fühler tauschen",
     "Fühlerkabel defekt → Fühler tauschen"
    ],
    "hinweis": "Beschreibung: Fehler im Messkreis, Störungsmeldung erscheint nur bei Pellematic Smart. · Lösungstabelle 18 (Brenngasfühler (nur bei Pellematic Smart – Fehler 5048))"
   },
   {
    "code": "5050",
    "titel": "Asche prüfen",
    "ursache": [
     "Aschebox ist voll."
    ],
    "abhilfe": [
     "Betreiber: Entleeren Sie den vollen Aschebehälter."
    ],
    "hinweis": "Lösungstabelle 19 (Asche prüfen (Fehler 5050))"
   },
   {
    "code": "5051",
    "titel": "Reserved",
    "ursache": [
     "Brennteller prüfen",
     "Reed- / Induktiver Sensor am Brennerteller keine Funktion",
     "Reed- / Induktiver Sensor am Brennteller defekt"
    ],
    "abhilfe": [
     "Brennteller prüfen → Brennteller ggf. reinigen und einstellen",
     "Reed- / Induktiver Sensor am Brennerteller keine Funktion → Einstellung Reed- / Induktiver Sensor und Verkabelung prüfen",
     "Reed- / Induktiver Sensor am Brennteller defekt → Reed- / Induktiven Sensor tauschen Speichern Sie die Logfiles mittels USB-Stick am Touch-Bedienteil für genauere Analysen."
    ],
    "hinweis": "Beschreibung: Diese Störungsmeldung erscheint, sobald nach 20 Versuchen kein Signal am Eingang DE1 empfangen wird. · Lösungstabelle 20 (Reserved (Fehler 5051))"
   },
   {
    "code": "5052",
    "titel": "PE Deckel Behälteranlage offen",
    "ursache": [
     "Endschalter am Deckel defekt"
    ],
    "abhilfe": [
     "Betreiber: Prüfen Sie ob der Deckel des Pellets-Vorratsbehälters ordnungsgemäß geschlossen ist.",
     "Endschalter am Deckel defekt → Schalter tauschen"
    ],
    "hinweis": "Beschreibung: Deckel Behälteranlage (bei PEB) offen – Eingang AK · Lösungstabelle 21 (Deckel Behälteranlage offen (nur bei Pellematic PEB – Fehler 5052))"
   },
   {
    "code": "5053",
    "titel": "PE Asche Warnung",
    "ursache": [
     "Endschalter defekt",
     "Motor-Drehzahl zu gering"
    ],
    "abhilfe": [
     "Betreiber: Entleeren Sie den vollen Aschebehälter und prüfen Sie den Ascheauslass am Kessel auf eventuelle Verstopfungen.",
     "Betreiber: Stellen Sie sicher, dass die Aschebox korrekt verschlossen und eingerastet ist.",
     "Endschalter defekt → Endschalter tauschen",
     "Motor-Drehzahl zu gering → Motor, Reed- / Induktiven Sensor und Mikroschalter prüfen"
    ],
    "hinweis": "Beschreibung: Aschebehälter nahezu voll · Lösungstabelle 16 (Aschebox entleeren (Fehler 5044) – Asche Warnung (Fehler 5053))"
   },
   {
    "code": "5054",
    "titel": "PE 1 Pellets Warnung",
    "ursache": [
     "Fühler nicht angesteckt (AE2)",
     "Parameter falsch eingestellt"
    ],
    "abhilfe": [
     "Fühler nicht angesteckt (AE2) → Fühler anstecken",
     "Parameter falsch eingestellt → Einstellungen im Menü Füllstand prüfen Im Menü FÜLLSTAND kann eine erfolgte Befüllung eingegeben werden.",
     "Wird bei nicht aktiviertem Ausgang der Kesselsteuerung Strom am Neutralleiter gemessen, werden die Störungsmeldungen ausgegeben."
    ],
    "hinweis": "Beschreibung: Der Füllstand des Pelletslagerraums ist unter den eingestellten Schwellwert gefallen. Überprüfen Sie den Pelletslagerraum, ob Pellets vorhanden sind. Solange noch Pellets vorhanden sind, läuft die Anlage automatisch weiter. Sie können die Meldung am Touch-Display bestätigen. Die Warnung bleibt im Hintergrund aktiv, bis eine Befüllung eingegeben wird. Sie sollten jetzt bei Ihrem Lieferanten Pellets nachbestellen. · Lösungstabelle 22 (Pellets Warnung (Fehler 5054))"
   },
   {
    "code": "5055",
    "titel": "Fehler Ausgang VAK",
    "ursache": [
     "Sicherung F1 defekt",
     "Anschluss Vakuumturbine",
     "Ausgang defekt"
    ],
    "abhilfe": [
     "Sicherung F1 defekt → Sicherung tauschen und Anlage neu starten",
     "Anschluss Vakuumturbine → Kontrolle Anschluss Vakuumturbine. Es muss eine Mindestlast von 60 W vorhanden sein.",
     "Ausgang defekt → Überprüfung mittels Strommessung, ggf. Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Die Mindestlast (60 W) vom Ausgang ist unterschritten. · Lösungstabelle 23 (Fehler Ausgang VAK (Fehler 5055))"
   },
   {
    "code": "5056",
    "titel": "Fehler Ausgang ZUEND",
    "ursache": [
     "Anschluss fehlerhaft",
     "Ausgang defekt"
    ],
    "abhilfe": [
     "Anschluss fehlerhaft → Verkabelung prüfen",
     "Ausgang defekt → Überprüfung mittels Strommessung, ggf. Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Sollte ein Ausgang defekt sein, werden alle für die Ausgänge möglichen Störungsmeldungen + Störung STB ausgegeben. Wird an nicht aktiviertem Ausgang der Kesselsteuerung Spannung am Neutralleiter gemessen, werden die jeweiligen Störungsmeldungen ausgegeben. · Lösungstabelle 24 (Fehler Ausgang)"
   },
   {
    "code": "5057",
    "titel": "Fehler Ausgang AV",
    "ursache": [
     "Anschluss fehlerhaft",
     "Ausgang defekt"
    ],
    "abhilfe": [
     "Anschluss fehlerhaft → Verkabelung prüfen",
     "Ausgang defekt → Überprüfung mittels Strommessung, ggf. Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Sollte ein Ausgang defekt sein, werden alle für die Ausgänge möglichen Störungsmeldungen + Störung STB ausgegeben. Wird an nicht aktiviertem Ausgang der Kesselsteuerung Spannung am Neutralleiter gemessen, werden die jeweiligen Störungsmeldungen ausgegeben. · Lösungstabelle 24 (Fehler Ausgang)"
   },
   {
    "code": "5058",
    "titel": "Fehler Ausgang RES2",
    "ursache": [
     "Anschluss fehlerhaft",
     "Ausgang defekt"
    ],
    "abhilfe": [
     "Anschluss fehlerhaft → Verkabelung prüfen",
     "Ausgang defekt → Überprüfung mittels Strommessung, ggf. Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Sollte ein Ausgang defekt sein, werden alle für die Ausgänge möglichen Störungsmeldungen + Störung STB ausgegeben. Wird an nicht aktiviertem Ausgang der Kesselsteuerung Spannung am Neutralleiter gemessen, werden die jeweiligen Störungsmeldungen ausgegeben. · Lösungstabelle 24 (Fehler Ausgang)"
   },
   {
    "code": "5059",
    "titel": "Fehler Ausgang MA",
    "ursache": [
     "Anschluss fehlerhaft",
     "Ausgang defekt"
    ],
    "abhilfe": [
     "Anschluss fehlerhaft → Verkabelung prüfen",
     "Ausgang defekt → Überprüfung mittels Strommessung, ggf. Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Sollte ein Ausgang defekt sein, werden alle für die Ausgänge möglichen Störungsmeldungen + Störung STB ausgegeben. Wird an nicht aktiviertem Ausgang der Kesselsteuerung Spannung am Neutralleiter gemessen, werden die jeweiligen Störungsmeldungen ausgegeben. · Lösungstabelle 24 (Fehler Ausgang)"
   },
   {
    "code": "5060",
    "titel": "Fehler Ausgang RA",
    "ursache": [
     "Anschluss fehlerhaft",
     "Ausgang defekt"
    ],
    "abhilfe": [
     "Anschluss fehlerhaft → Verkabelung prüfen",
     "Ausgang defekt → Überprüfung mittels Strommessung, ggf. Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Sollte ein Ausgang defekt sein, werden alle für die Ausgänge möglichen Störungsmeldungen + Störung STB ausgegeben. Wird an nicht aktiviertem Ausgang der Kesselsteuerung Spannung am Neutralleiter gemessen, werden die jeweiligen Störungsmeldungen ausgegeben. · Lösungstabelle 24 (Fehler Ausgang)"
   },
   {
    "code": "5061",
    "titel": "Fehler Ausgang SM",
    "ursache": [
     "Anschluss fehlerhaft",
     "Ausgang defekt"
    ],
    "abhilfe": [
     "Anschluss fehlerhaft → Verkabelung prüfen",
     "Ausgang defekt → Überprüfung mittels Strommessung, ggf. Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Sollte ein Ausgang defekt sein, werden alle für die Ausgänge möglichen Störungsmeldungen + Störung STB ausgegeben. Wird an nicht aktiviertem Ausgang der Kesselsteuerung Spannung am Neutralleiter gemessen, werden die jeweiligen Störungsmeldungen ausgegeben. · Lösungstabelle 24 (Fehler Ausgang)"
   },
   {
    "code": "5062",
    "titel": "Fehler Ausgang SZ",
    "ursache": [
     "Anschluss fehlerhaft",
     "Ausgang defekt"
    ],
    "abhilfe": [
     "Anschluss fehlerhaft → Verkabelung prüfen",
     "Ausgang defekt → Überprüfung mittels Strommessung, ggf. Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Sollte ein Ausgang defekt sein, werden alle für die Ausgänge möglichen Störungsmeldungen + Störung STB ausgegeben. Wird an nicht aktiviertem Ausgang der Kesselsteuerung Spannung am Neutralleiter gemessen, werden die jeweiligen Störungsmeldungen ausgegeben. · Lösungstabelle 24 (Fehler Ausgang)"
   },
   {
    "code": "5063",
    "titel": "Fehler Ausgang UW",
    "ursache": [
     "Anschluss fehlerhaft",
     "Ausgang defekt"
    ],
    "abhilfe": [
     "Anschluss fehlerhaft → Verkabelung prüfen",
     "Ausgang defekt → Überprüfung mittels Strommessung, ggf. Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Sollte ein Ausgang defekt sein, werden alle für die Ausgänge möglichen Störungsmeldungen + Störung STB ausgegeben. Wird an nicht aktiviertem Ausgang der Kesselsteuerung Spannung am Neutralleiter gemessen, werden die jeweiligen Störungsmeldungen ausgegeben. · Lösungstabelle 24 (Fehler Ausgang)"
   },
   {
    "code": "5064",
    "titel": "Fehler Ausgang LUFT",
    "ursache": [
     "Anschluss fehlerhaft",
     "Ausgang defekt"
    ],
    "abhilfe": [
     "Anschluss fehlerhaft → Verkabelung prüfen",
     "Ausgang defekt → Überprüfung mittels Strommessung, ggf. Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Sollte ein Ausgang defekt sein, werden alle für die Ausgänge möglichen Störungsmeldungen + Störung STB ausgegeben. Wird an nicht aktiviertem Ausgang der Kesselsteuerung Spannung am Neutralleiter gemessen, werden die jeweiligen Störungsmeldungen ausgegeben. · Lösungstabelle 24 (Fehler Ausgang)"
   },
   {
    "code": "5065",
    "titel": "Fehler Ausgang RA1",
    "ursache": [
     "Anschluss fehlerhaft",
     "Ausgang defekt"
    ],
    "abhilfe": [
     "Anschluss fehlerhaft → Verkabelung prüfen",
     "Ausgang defekt → Überprüfung mittels Strommessung, ggf. Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Sollte ein Ausgang defekt sein, werden alle für die Ausgänge möglichen Störungsmeldungen + Störung STB ausgegeben. Wird an nicht aktiviertem Ausgang der Kesselsteuerung Spannung am Neutralleiter gemessen, werden die jeweiligen Störungsmeldungen ausgegeben. · Lösungstabelle 24 (Fehler Ausgang)"
   },
   {
    "code": "5066",
    "titel": "Fehler Ausgang RES1",
    "ursache": [
     "Anschluss fehlerhaft",
     "Ausgang defekt"
    ],
    "abhilfe": [
     "Anschluss fehlerhaft → Verkabelung prüfen",
     "Ausgang defekt → Überprüfung mittels Strommessung, ggf. Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Sollte ein Ausgang defekt sein, werden alle für die Ausgänge möglichen Störungsmeldungen + Störung STB ausgegeben. Wird an nicht aktiviertem Ausgang der Kesselsteuerung Spannung am Neutralleiter gemessen, werden die jeweiligen Störungsmeldungen ausgegeben. · Lösungstabelle 24 (Fehler Ausgang)"
   },
   {
    "code": "5067",
    "titel": "Fehler Ausgang ZW",
    "ursache": [
     "Anschluss fehlerhaft",
     "Ausgang defekt"
    ],
    "abhilfe": [
     "Anschluss fehlerhaft → Verkabelung prüfen",
     "Ausgang defekt → Überprüfung mittels Strommessung, ggf. Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Sollte ein Ausgang defekt sein, werden alle für die Ausgänge möglichen Störungsmeldungen + Störung STB ausgegeben. Wird an nicht aktiviertem Ausgang der Kesselsteuerung Spannung am Neutralleiter gemessen, werden die jeweiligen Störungsmeldungen ausgegeben. · Lösungstabelle 24 (Fehler Ausgang)"
   },
   {
    "code": "5068",
    "titel": "Fehler Ausgang ES",
    "ursache": [
     "Anschluss fehlerhaft",
     "Ausgang defekt"
    ],
    "abhilfe": [
     "Anschluss fehlerhaft → Verkabelung prüfen",
     "Ausgang defekt → Überprüfung mittels Strommessung, ggf. Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Sollte ein Ausgang defekt sein, werden alle für die Ausgänge möglichen Störungsmeldungen + Störung STB ausgegeben. Wird an nicht aktiviertem Ausgang der Kesselsteuerung Spannung am Neutralleiter gemessen, werden die jeweiligen Störungsmeldungen ausgegeben. · Lösungstabelle 24 (Fehler Ausgang)"
   },
   {
    "code": "5069",
    "titel": "Kurzschluss 24V",
    "ursache": [
     "Ein Fühler oder Schalter vom Schwachstrombereich hat einen Kurzschluss",
     "Eingang/Ausgang defekt"
    ],
    "abhilfe": [
     "Ein Fühler oder Schalter vom Schwachstrombereich hat einen Kurzschluss → angeschlossene Fühler oder Schalter prüfen",
     "Eingang/Ausgang defekt → Kesselsteuerung tauschen"
    ],
    "hinweis": "Beschreibung: Ein 24V Eingang/Ausgang hat einen Kurzschluss. · Lösungstabelle 25 (Kurzschluss 24V (Fehler 5069))"
   },
   {
    "code": "5070",
    "titel": "Wasserdruck zu gering",
    "ursache": [
     "Der Wasserdruck ist unter 1 bar gefallen. Der Druckschalter hat ausgelöst."
    ],
    "abhilfe": [
     "Betreiber: Anlagendruck prüfen und bei Bedarf Heizungswasser nachfüllen. Anlage auf mögliche Leckagen prüfen."
    ],
    "hinweis": "Lösungstabelle 26 (Wasserdruck zu gering (Fehler 5070))"
   },
   {
    "code": "5071",
    "titel": "Überhitzung Aschekanal",
    "ursache": [
     "Verbrennung nicht optimal",
     "Brennteller prüfen"
    ],
    "abhilfe": [
     "Verbrennung nicht optimal → Brennraum und Verbrennung prüfen",
     "Brennteller prüfen → Brennteller reinigen"
    ],
    "hinweis": "Beschreibung: Die Temperatur der Ascheschnecke hat beim Austragen wiederholt 80 °C überschritten. Nach dem dritten Auftreten der Störung wird der Kessel aus Sicherheitsgründen abgeschaltet. · Lösungstabelle 27 (Überhitzung Aschekanal (Fehler 5071))"
   },
   {
    "code": "5072",
    "titel": "Wärmetauscherreinigung klemmt",
    "ursache": [
     "Anschluss fehlerhaft",
     "Fühlerkabel defekt",
     "Wärmetauscherreinigung schwergängig oder blockiert"
    ],
    "abhilfe": [
     "Anschluss fehlerhaft → Verkabelung prüfen (DE2)",
     "Fühlerkabel defekt → Fühler tauschen",
     "Wärmetauscherreinigung schwergängig oder blockiert → Wärmetauscherreinigung auf Freigängigkeit kontrollieren (Ausgangstest)"
    ],
    "hinweis": "Beschreibung: Die Funktion der Wärmetauscherreinigung war für mehr als 60 Sekunden nicht gegeben. Der Anlage bleibt in Betrieb. · Lösungstabelle 28 (Wärmetauscherreinigung klemmt (Fehler 5072))"
   },
   {
    "code": "5073",
    "titel": "Kein Durchfluss bei Spülvorrichtung",
    "ursache": [
     "Anschluss fehlerhaft",
     "Sensor falsch positioniert"
    ],
    "abhilfe": [
     "Betreiber: Wasserzufuhr und Wasserzuleitung auf einwandfreie Funktion und Dichtheit prüfen.",
     "Anschluss fehlerhaft → Verkabelung prüfen (R2)",
     "Sensor falsch positioniert → Position des Sensors kontrollieren"
    ],
    "hinweis": "Beschreibung: Es wurde keine Ordnungsgemäßige Spülfunktion erkannt. Die Anlage bleibt in Betrieb. · Lösungstabelle 29 (Kein Durchfluss bei Spülvorrichtung (Fehler 5073))"
   }
  ]
 },
 "viessmann-vitoligno-300-c-12": {
  "quelle": {
   "titel": "Viessmann Montage- und Serviceanleitung Vitotrol 350 (Fernbedienung für Vitoligno 200-S, 250-S, 300-C, 300-H), 5772653 03/2015, Tabelle Störungscodes",
   "url": "https://community.viessmann.de/viessmann/attachments/viessmann/customers-wood/593/1/5772653,%2003-2015,%201,%20de_DE,%20PDF.pdf"
  },
  "stand": "03/2015",
  "hinweis": "Codes, wie sie die Fernbedienung Vitotrol 350 anzeigt. Die Anleitung ist von 2015 und gilt für mehrere Vitoligno-Kessel. Die Codes 90 bis B2 sind nicht übernommen, weil sie sich im PDF nicht eindeutig einer Ursache zuordnen ließen.",
  "codes": [
   {
    "code": "20",
    "titel": "Kurzschluss Kesseltemperatursensor (Kesselvorlauf)",
    "ursache": [
     "Kurzschluss Kesseltemperatursensor (Kesselvorlauf)"
    ]
   },
   {
    "code": "21",
    "titel": "Kurzschluss Kesselrücklauftemperatursensor",
    "ursache": [
     "Kurzschluss Kesselrücklauftemperatursensor"
    ]
   },
   {
    "code": "22",
    "titel": "Kurzschluss Abgastemperatursensor",
    "ursache": [
     "Kurzschluss Abgastemperatursensor"
    ]
   },
   {
    "code": "24",
    "titel": "Kurzschluss Außentemperatursensor",
    "ursache": [
     "Kurzschluss Außentemperatursensor"
    ]
   },
   {
    "code": "25",
    "titel": "Kurzschluss Puffertemperatursensor 1 (oben)",
    "ursache": [
     "Kurzschluss Puffertemperatursensor 1 (oben)"
    ]
   },
   {
    "code": "26",
    "titel": "Kurzschluss Puffertemperatursensor 2",
    "ursache": [
     "Kurzschluss Puffertemperatursensor 2"
    ]
   },
   {
    "code": "27",
    "titel": "Kurzschluss Puffertemperatursensor 3",
    "ursache": [
     "Kurzschluss Puffertemperatursensor 3"
    ]
   },
   {
    "code": "28",
    "titel": "Kurzschluss Puffertemperatursensor 4",
    "ursache": [
     "Kurzschluss Puffertemperatursensor 4"
    ]
   },
   {
    "code": "29",
    "titel": "Kurzschluss Puffertemperatursensor 5",
    "ursache": [
     "Kurzschluss Puffertemperatursensor 5"
    ]
   },
   {
    "code": "30",
    "titel": "Unterbrechung Kesselvorlauftemperatursensor",
    "ursache": [
     "Unterbrechung Kesselvorlauftemperatursensor"
    ]
   },
   {
    "code": "31",
    "titel": "Unterbrechung Kesselrücklauftemperatursensor",
    "ursache": [
     "Unterbrechung Kesselrücklauftemperatursensor"
    ]
   },
   {
    "code": "32",
    "titel": "Unterbrechung Abgastemperatursensor",
    "ursache": [
     "Unterbrechung Abgastemperatursensor"
    ]
   },
   {
    "code": "34",
    "titel": "Unterbrechung Außentemperatursensor",
    "ursache": [
     "Unterbrechung Außentemperatursensor"
    ]
   },
   {
    "code": "35",
    "titel": "Unterbrechung Puffertemperatursensor 1 (oben)",
    "ursache": [
     "Unterbrechung Puffertemperatursensor 1 (oben)"
    ]
   },
   {
    "code": "36",
    "titel": "Unterbrechung Puffertemperatursensor 2",
    "ursache": [
     "Unterbrechung Puffertemperatursensor 2"
    ]
   },
   {
    "code": "37",
    "titel": "Unterbrechung Puffertemperatursensor 3",
    "ursache": [
     "Unterbrechung Puffertemperatursensor 3"
    ]
   },
   {
    "code": "38",
    "titel": "Unterbrechung Puffertemperatursensor 4",
    "ursache": [
     "Unterbrechung Puffertemperatursensor 4"
    ]
   },
   {
    "code": "39",
    "titel": "Unterbrechung Puffertemperatursensor 5",
    "ursache": [
     "Unterbrechung Puffertemperatursensor 5"
    ]
   },
   {
    "code": "41",
    "titel": "Kommunikationsstörung Erweiterungssatz 1 (KM-Bus)",
    "ursache": [
     "Kommunikationsstörung Erweiterungssatz 1 (KM-Bus)"
    ],
    "abhilfe": [
     "Verdrahtung Erweiterungssatz (KM-Bus) prüfen"
    ]
   },
   {
    "code": "42",
    "titel": "Kommunikationsstörung Erweiterungssatz 2 (KM-Bus)",
    "ursache": [
     "Kommunikationsstörung Erweiterungssatz 2 (KM-Bus)"
    ],
    "abhilfe": [
     "Verdrahtung Erweiterungssatz (KM-Bus) prüfen"
    ]
   },
   {
    "code": "43",
    "titel": "Kommunikationsstörung Erweiterungssatz 3 (KM-Bus)",
    "ursache": [
     "Kommunikationsstörung Erweiterungssatz 3 (KM-Bus)"
    ],
    "abhilfe": [
     "Verdrahtung Erweiterungssatz (KM-Bus) prüfen"
    ]
   },
   {
    "code": "44",
    "titel": "Kommunikationsstörung Fernbedienung 1 (KM-Bus)",
    "ursache": [
     "Kommunikationsstörung Fernbedienung 1 (KM-Bus)"
    ],
    "abhilfe": [
     "Verdrahtung Fernbedienung prüfen"
    ]
   },
   {
    "code": "45",
    "titel": "Kommunikationsstörung Fernbedienung 2 (KM-Bus)",
    "ursache": [
     "Kommunikationsstörung Fernbedienung 2 (KM-Bus)"
    ],
    "abhilfe": [
     "Verdrahtung Fernbedienung prüfen"
    ]
   },
   {
    "code": "46",
    "titel": "Kommunikationsstörung Fernbedienung 3 (KM-Bus)",
    "ursache": [
     "Kommunikationsstörung Fernbedienung 3 (KM-Bus)"
    ],
    "abhilfe": [
     "Verdrahtung Fernbedienung prüfen"
    ]
   },
   {
    "code": "51",
    "titel": "Kurzschluss Vorlauftemperatursensor Gruppe 1",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Gruppe 1"
    ],
    "abhilfe": [
     "Vorlauftemperatursensor Gruppe 1 prüfen"
    ]
   },
   {
    "code": "52",
    "titel": "Kurzschluss Vorlauftemperatursensor Gruppe 2",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Gruppe 2"
    ],
    "abhilfe": [
     "Vorlauftemperatursensor Gruppe 2 prüfen"
    ]
   },
   {
    "code": "53",
    "titel": "Kurzschluss Vorlauftemperatursensor Gruppe 3",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Gruppe 3"
    ],
    "abhilfe": [
     "Vorlauftemperatursensor Gruppe 3 prüfen"
    ]
   },
   {
    "code": "54",
    "titel": "Kurzschluss Warmwassertemperatursensor",
    "ursache": [
     "Kurzschluss Warmwassertemperatursensor"
    ],
    "abhilfe": [
     "Warmwassertemperatursensor prüfen"
    ]
   },
   {
    "code": "55",
    "titel": "Kurzschluss Rücklauftemperatursensor Warmwasser",
    "ursache": [
     "Kurzschluss Rücklauftemperatursensor Warmwasser"
    ],
    "abhilfe": [
     "Rücklauftemperatursensor Warmwasser prüfen"
    ]
   },
   {
    "code": "56",
    "titel": "Störung Heizung Vorlauffühler Unterbrechung",
    "ursache": [
     "Störung Heizung Vorlauffühler Unterbrechung"
    ]
   },
   {
    "code": "61",
    "titel": "Unterbrechung Vorlauftemperatursensor Gruppe 1",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Gruppe 1"
    ],
    "abhilfe": [
     "Vorlauftemperatursensor Gruppe 1 prüfen"
    ]
   },
   {
    "code": "62",
    "titel": "Unterbrechung Vorlauftemperatursensor Gruppe 2",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Gruppe 2"
    ],
    "abhilfe": [
     "Vorlauftemperatursensor Gruppe 2 prüfen"
    ]
   },
   {
    "code": "63",
    "titel": "Unterbrechung Vorlauftemperatursensor Gruppe 3",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Gruppe 3"
    ],
    "abhilfe": [
     "Vorlauftemperatursensor Gruppe 3 prüfen"
    ]
   },
   {
    "code": "64",
    "titel": "Unterbrechung Warmwassertemperatursensor",
    "ursache": [
     "Unterbrechung Warmwassertemperatursensor"
    ],
    "abhilfe": [
     "Warmwassertemperatursensor prüfen"
    ]
   },
   {
    "code": "65",
    "titel": "Unterbrechung Rücklauftemperatursensor Warmwasser",
    "ursache": [
     "Unterbrechung Rücklauftemperatursensor Warmwasser"
    ],
    "abhilfe": [
     "Rücklauftemperatursensor Warmwasser prüfen"
    ]
   },
   {
    "code": "66",
    "titel": "Störung Heizung Vorlauffühler Kurzschluss",
    "ursache": [
     "Störung Heizung Vorlauffühler Kurzschluss"
    ]
   },
   {
    "code": "B3",
    "titel": "Störung externe Beschickung",
    "ursache": [
     "Störung externe Beschickung"
    ]
   },
   {
    "code": "B4",
    "titel": "Silo leer",
    "ursache": [
     "Silo leer"
    ],
    "abhilfe": [
     "Brennstofflager füllen"
    ]
   },
   {
    "code": "B5",
    "titel": "Störung Motor Einschubschnecke",
    "ursache": [
     "Störung Motor Einschubschnecke"
    ],
    "abhilfe": [
     "Motor Einschubschnecke prüfen"
    ]
   },
   {
    "code": "B6",
    "titel": "Störung Motor Förderschnecke",
    "ursache": [
     "Störung Motor Förderschnecke"
    ],
    "abhilfe": [
     "Motor Förderschnecke prüfen"
    ]
   },
   {
    "code": "B7",
    "titel": "Störung Motor Austragung",
    "ursache": [
     "Störung Motor Austragung"
    ],
    "abhilfe": [
     "Motor Austragung prüfen"
    ]
   },
   {
    "code": "B8",
    "titel": "Störung Motor Saugturbine",
    "ursache": [
     "Störung Motor Saugturbine"
    ],
    "abhilfe": [
     "Motor Saugturbine prüfen"
    ]
   },
   {
    "code": "B9",
    "titel": "Störung Reversierung Einschubschnecke",
    "ursache": [
     "Störung Reversierung Einschubschnecke"
    ],
    "abhilfe": [
     "Einschubschnecke prüfen",
     "Aktorentest Einschubschnecke"
    ]
   },
   {
    "code": "BA",
    "titel": "Störung Wartungsdeckel Einschub",
    "ursache": [
     "Störung Wartungsdeckel Einschub"
    ],
    "abhilfe": [
     "Position Wartungsdeckel prüfen",
     "Endschalter prüfen"
    ]
   },
   {
    "code": "BB",
    "titel": "Störung Wartungsdeckel Förderschnecke",
    "ursache": [
     "Störung Wartungsdeckel Förderschnecke"
    ],
    "abhilfe": [
     "Position Wartungsdeckel prüfen",
     "Endschalter prüfen"
    ]
   },
   {
    "code": "BC",
    "titel": "Störung Wartungsdeckel Austragung",
    "ursache": [
     "Störung Wartungsdeckel Austragung"
    ],
    "abhilfe": [
     "Position Wartungsdeckel prüfen",
     "Endschalter prüfen"
    ]
   },
   {
    "code": "BD",
    "titel": "Störung Endschalter Silotür",
    "ursache": [
     "Störung Endschalter Silotür"
    ],
    "abhilfe": [
     "Verschluss der Tür prüfen",
     "Endschalter prüfen"
    ]
   },
   {
    "code": "BE",
    "titel": "Störung Lichtschranke Austragung",
    "ursache": [
     "Störung Lichtschranke Austragung"
    ],
    "abhilfe": [
     "Lichtschranke prüfen"
    ]
   },
   {
    "code": "F9",
    "titel": "Störung Rostantrieb",
    "ursache": [
     "Störung Rostantrieb"
    ],
    "abhilfe": [
     "Rostantrieb und Gängigkeit des Rosts prüfen"
    ]
   },
   {
    "code": "2000",
    "titel": "Störung CAN-Bus Holzkessel: keine Verbindung zum Holzkessel",
    "ursache": [
     "Störung CAN-Bus Holzkessel: keine Verbindung zum Holzkessel"
    ]
   },
   {
    "code": "2001",
    "titel": "Kommunikation mit Reglermodul 1 gestört, keine Verbindung",
    "ursache": [
     "Kommunikation mit Reglermodul 1 gestört, keine Verbindung"
    ],
    "abhilfe": [
     "CAN-Bus-Leitung Reglermodul 1 prüfen"
    ]
   },
   {
    "code": "2002",
    "titel": "Kommunikation mit Reglermodul 2 gestört, keine Verbindung",
    "ursache": [
     "Kommunikation mit Reglermodul 2 gestört, keine Verbindung"
    ],
    "abhilfe": [
     "CAN-Bus-Leitung Reglermodul 2 prüfen"
    ]
   },
   {
    "code": "2003",
    "titel": "Kommunikation mit Reglermodul 3 gestört, keine Verbindung",
    "ursache": [
     "Kommunikation mit Reglermodul 3 gestört, keine Verbindung"
    ],
    "abhilfe": [
     "CAN-Bus-Leitung Reglermodul 3 prüfen"
    ]
   },
   {
    "code": "2004",
    "titel": "Kommunikation mit Reglermodul 4 gestört, keine Verbindung",
    "ursache": [
     "Kommunikation mit Reglermodul 4 gestört, keine Verbindung"
    ],
    "abhilfe": [
     "CAN-Bus-Leitung Reglermodul 4 prüfen"
    ]
   },
   {
    "code": "2005",
    "titel": "Kommunikation mit Reglermodul 5 gestört, keine Verbindung",
    "ursache": [
     "Kommunikation mit Reglermodul 5 gestört, keine Verbindung"
    ],
    "abhilfe": [
     "CAN-Bus-Leitung Reglermodul 5 prüfen"
    ]
   }
  ]
 },
 "viessmann-vitocal-250-a-251-a04": {
  "quelle": {
   "titel": "Viessmann Serviceanleitung für die Fachkraft: Viessmann One Base, Systemkonfiguration und Diagnose für Wärmepumpen (6200041 DE 7/2024), Kapitel Störungsmeldungen",
   "url": "https://community.viessmann.de/viessmann/attachments/viessmann/customers-heatpump-hybrid/146266/1/6200041VSA00006_1.pdf"
  },
  "stand": "7/2024",
  "hinweis": "Gilt für Wärmepumpen mit Viessmann One Base (u. a. Vitocal 250-A). Welche Meldungen auftreten, hängt von der Anlage ab. Ausführliche Maßnahmen je Code stehen in der Serviceanleitung. Die Serviceanleitung Viessmann One Base gilt für alle Baugrößen der Vitocal 250-A.",
  "codes": [
   {
    "code": "F.1",
    "titel": "Unterbrechung Vorlauftemperatursensor",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Sekundärkreis/Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.2",
    "titel": "Kurzschluss Vorlauftemperatursensor",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Sekundärkreis/ Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.3",
    "titel": "Unterbrechung Rücklauftemperatursensor",
    "ursache": [
     "Unterbrechung Rücklauftemperatursensor Sekundärkreis"
    ],
    "hinweis": "Verhalten der Anlage: Kein Abtauen; Keine Raumkühlung"
   },
   {
    "code": "F.4",
    "titel": "Kurzschluss Rücklauftemperatursensor",
    "ursache": [
     "Kurzschluss Rücklauftemperatursensor Sekundärkreis"
    ],
    "hinweis": "Verhalten der Anlage: Kein Abtauen; Keine Raumkühlung"
   },
   {
    "code": "F.7",
    "titel": "Unterbrechung Speichertemperatursensor",
    "ursache": [
     "Unterbrechung Speichertemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Nur Raumbeheizung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.8",
    "titel": "Kurzschluss Speichertemperatursensor",
    "ursache": [
     "Kurzschluss Speichertemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Nur Raumbeheizung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.13",
    "titel": "Unterbrechung Außentemperatursensor",
    "ursache": [
     "Unterbrechung Außentemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Zur Berechnung des Vorlauftemperatur-Sollwerts wird ein Außentemperaturwert von 0 °C verwendet."
   },
   {
    "code": "F.14",
    "titel": "Kurzschluss Außentemperatursensor",
    "ursache": [
     "Kurzschluss Außentemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Zur Berechnung des Vorlauftemperatur-Sollwerts wird ein Außentemperaturwert von 0 °C verwendet."
   },
   {
    "code": "F.33",
    "titel": "Unterbrechung Primäreintrittstemperatursensor Wärmepumpe",
    "ursache": [
     "Unterbrechung Lufteintrittstemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.34",
    "titel": "Kurzschluss Primäreintrittstemperatursensor Wärmepumpe",
    "ursache": [
     "Kurzschluss Lufteintrittstemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.74",
    "titel": "Hydraulischer Anlagendruck zu niedrig",
    "ursache": [
     "Hydraulischer Anlagendruck zu niedrig"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.75",
    "titel": "Kein Volumenstrom im Hydraulikkreis",
    "ursache": [
     "Kein Volumenstrom im Sekundärkreis",
     "Volumenstromsensor defekt",
     "Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.78",
    "titel": "Keine Kommunikation mit Bedienteil",
    "ursache": [
     "Keine Kommunikation mit Bedienteil"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe im Regelbetrieb; Keine Kommunikation zwischen Bedieneinheit HMI und Elektronikmodul HPMU"
   },
   {
    "code": "F.87",
    "titel": "Überdruck Anlage",
    "ursache": [
     "Hydraulischer Anlagendruck zu hoch"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe auf Störung"
   },
   {
    "code": "F.91",
    "titel": "Kommunikationsfehler DIO",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul DIO"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe im Regelbetrieb; Elektronikmodul DIO im Notbetrieb"
   },
   {
    "code": "F.92",
    "titel": "Kommunikationsfehler ADIO",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul ADIO"
    ],
    "hinweis": "Verhalten der Anlage: Diagnose; Wärmepumpe im Regelbetrieb; Elektronikmodul ADIO im Notbetrieb"
   },
   {
    "code": "F.100",
    "titel": "Spannungsfehler PlusBus",
    "ursache": [
     "Spannungsfehler PlusBus: < 10 V"
    ],
    "hinweis": "Verhalten der Anlage: Am PlusBus angeschlossene Elektronikmodule im Notbetrieb; Keine Kommunikation über PlusBus möglich"
   },
   {
    "code": "F.101",
    "titel": "Kurzschluss PlusBus",
    "ursache": [
     "Kurzschluss PlusBus"
    ],
    "hinweis": "Verhalten der Anlage: Am PlusBus angeschlossene Elektronikmodule im Notbetrieb; Keine Kommunikation über PlusBus möglich; Ggf. liegen weitere Störungsmeldungen vor: F.91, F."
   },
   {
    "code": "F.111",
    "titel": "Unterbrechung Flüssiggastemperatursensor Heizen",
    "ursache": [
     "Unterbrechung Flüssiggastemperatursensor Heizen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.112",
    "titel": "Kurzschluss Flüssiggastemperatursensor Heizen",
    "ursache": [
     "Kurzschluss Flüssiggastemperatursensor Heizen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.117",
    "titel": "Unterbrechung Sauggastemperatursensor Verdampfer",
    "ursache": [
     "Unterbrechung Sauggastemperatursensor Verdampfer"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.118",
    "titel": "Kurzschluss Sauggastemperatursensor Verdampfer",
    "ursache": [
     "Kurzschluss Sauggastemperatursensor Verdampfer"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.121",
    "titel": "Fehler Kommunikation Wechselrichter",
    "ursache": [
     "Keine Kommunikation zwischen Inverter und Wärmepumpenregelung"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.123",
    "titel": "Unterbrechung Flüssiggastemperatursensor Verflüssiger",
    "ursache": [
     "Unterbrechung Flüssiggastemperatursensor Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.124",
    "titel": "Kurzschluss Flüssiggastemperatursensor Verflüssiger",
    "ursache": [
     "Kurzschluss Flüssiggastemperatursensor Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.134",
    "titel": "Kommunikationsfehler Inverter",
    "ursache": [
     "Kommunikationsfehler Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Diagnose Regelbetrieb"
   },
   {
    "code": "F.147",
    "titel": "Unterbrechung Sauggastemperatursensor Verdichter",
    "ursache": [
     "Unterbrechung Sauggastemperatursensor Verdichter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.148",
    "titel": "Kurzschluss Sauggastemperatursensor Verdichter",
    "ursache": [
     "Kurzschluss Sauggastemperatursensor Verdichter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.149",
    "titel": "Unterbrechung Flüssiggastemperatursensor Kühlen",
    "ursache": [
     "Unterbrechung Flüssiggastemperatursensor Kühlen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis im Regelbetrieb mit Ersatzwerten"
   },
   {
    "code": "F.150",
    "titel": "Kurzschluss Flüssiggastemperatursensor Kühlen",
    "ursache": [
     "Kurzschluss Flüssiggastemperatursensor Kühlen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis im Notbetrieb mit Ersatzwerten"
   },
   {
    "code": "F.151",
    "titel": "Unterbrechung Heißgastemperatursensor",
    "ursache": [
     "Unterbrechung Heißgastemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.152",
    "titel": "Kurzschluss Heißgastemperatursensor",
    "ursache": [
     "Kurzschluss Heißgastemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.155",
    "titel": "Fehler Elektronisches Expansionsventil 1",
    "ursache": [
     "Vorübergehende Abweichung der Stellung des elektronischen Expansionsventils 1"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb"
   },
   {
    "code": "F.156",
    "titel": "Fehler Elektronisches Expansionsventil 2",
    "ursache": [
     "Vorübergehende Abweichung der Stellung des elektronischen Expansionsventils 2"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb"
   },
   {
    "code": "F.160",
    "titel": "Kommunikationsstörung CAN-BUS",
    "ursache": [
     "Kommunikationsstörung CAN-BUS"
    ],
    "hinweis": "Verhalten der Anlage: Anzeige an Bedieneinheit HMI: „Verbindungsfehler“. Keine Kommunikation zwischen Bedieneinheit HMI und Elektronikmodul HPMU."
   },
   {
    "code": "F.425",
    "titel": "Zeitsynchronisierung fehlgeschlagen",
    "ursache": [
     "Zeitsynchronisierung nicht möglich, da Batteriespannung im Elektronikmodul HPMU zu niedrig"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe im Regelbetrieb; Keine Berechnung der Energiebilanz"
   },
   {
    "code": "F.430",
    "titel": "Kommunikationsfehler Gateway",
    "ursache": [
     "Kommunikationsfehler Gateway (WAGO KNX/TP)"
    ],
    "hinweis": "Verhalten der Anlage: Betrieb mit internen Sollwertvorgaben der Wärmepumpenregelung"
   },
   {
    "code": "F.431",
    "titel": "Kommunikationsfehler KNX",
    "ursache": [
     "Interner Fehler am Gateway (WAGO KNX/TP)"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kommunikation mit Gebäudeleittechnik-System"
   },
   {
    "code": "F.454",
    "titel": "Falsche Softwareversion",
    "ursache": [
     "Falsche Softwareversion für die Elektronikmodule und/oder den Kältekreisregler"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis wird verriegelt."
   },
   {
    "code": "F.472",
    "titel": "Kommunikation Energiezähler unterbrochen",
    "ursache": [
     "Kommunikation Energiezähler unterbrochen"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb ohne Energiezähler"
   },
   {
    "code": "F.519",
    "titel": "Kommunikationsfehler BACnet",
    "ursache": [
     "Interner Fehler am Gateway (BACnet/IP)"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kommunikation mit Gebäudeleittechnik-System"
   },
   {
    "code": "F.520",
    "titel": "Kommunikationsfehler Modbus",
    "ursache": [
     "Kommunikationsfehler zwischen Kältekreisregler VCMU und Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.544",
    "titel": "Unterbrechung Vorlauftemperatursensor HK 2",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Heiz-/Kühlkreis 2 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.545",
    "titel": "Kurzschluss Vorlauftemperatursensor HK 2",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Heiz-/Kühlkreis 2 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.546",
    "titel": "Unterbrechung Vorlauftemperatursensor HK 3",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor HK 3"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.547",
    "titel": "Kurzschluss Vorlauftemperatursensor HK 3",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Heiz-/Kühlkreis 3 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.548",
    "titel": "Unterbrechung Vorlauftemperatursensor HK 4",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Heiz-/Kühlkreis 4 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.549",
    "titel": "Kurzschluss Vorlauftemperatursensor HK 4",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Heiz-/Kühlkreis 4 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.578",
    "titel": "Unterbrechung Raumtemperatursensor Funk-Fernbedienung",
    "ursache": [
     "Unterbrechung des Raumtemperatursensors der Funk-Fernbedienung für Heiz-/Kühlkreis 2"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb ohne Raumtemperatur-Einfluss"
   },
   {
    "code": "F.616",
    "titel": "Inkompatible Softwareversion im Steuergeräteverbund erkannt",
    "ursache": [
     "Softwareversionen der Elektronikmodule HPMU und VCMU sind nicht kompatibel."
    ],
    "hinweis": "Verhalten der Anlage: Außeneinheit wird nicht angefordert."
   },
   {
    "code": "F.685",
    "titel": "Kommunikationsfehler Elektronikmodul HPMU",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul HPMU"
    ],
    "hinweis": "Verhalten der Anlage: Funktion der angeschlossenen Komponenten im Notbetrieb; Frostschutzfunktion aktiv"
   },
   {
    "code": "F.686",
    "titel": "Kommunikationsfehler Kältekreisregler",
    "ursache": [
     "Kommunikationsfehler Kältekreisregler VCMU"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.687",
    "titel": "Kommunikationsfehler EHCU",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul EHCU"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet.; Keine Funktion der angeschlossenen Komponenten"
   },
   {
    "code": "F.744",
    "titel": "Bedienteil ist nicht kompatibel",
    "ursache": [
     "Bedienteil ist nicht kompatibel"
    ],
    "hinweis": "Verhalten der Anlage: Keine oder eingeschränkte Funktion der Bedieneinheit HMI"
   },
   {
    "code": "F.745",
    "titel": "Inkompatible Systemkonfiguration",
    "ursache": [
     "Nicht kompatible Systemkonfiguration"
    ],
    "hinweis": "Verhalten der Anlage: Keine Funktion der Wärmepumpe"
   },
   {
    "code": "F.747",
    "titel": "Interner Fehler der Bedieneinheit",
    "ursache": [
     "Interner Fehler der Bedieneinheit"
    ],
    "hinweis": "Verhalten der Anlage: Bedienung der Wärmepumpe über die Bedieneinheit HMI ist nicht möglich."
   },
   {
    "code": "F.748",
    "titel": "Fehler Touchbedienfeld des Bedienteils",
    "ursache": [
     "Fehler Touchbedienfeld des Bedienteils"
    ],
    "hinweis": "Verhalten der Anlage: Keine oder eingeschränkte Funktion der Bedieneinheit HMI"
   },
   {
    "code": "F.749",
    "titel": "Firmwarestände der Steuergeräte zueinander inkompatibel",
    "ursache": [
     "Softwareversionen der Elektronikmodule und des Kältekreisreglers sind nicht kompatibel."
    ],
    "hinweis": "Verhalten der Anlage: Keine Funktion der Wärmepumpe"
   },
   {
    "code": "F.764",
    "titel": "Weiterer CAN-BUS-Teilnehmer meldet eine Störung",
    "ursache": [
     "Weiterer CAN-BUS-Teilnehmer meldet eine Störung"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpenkaskade: Heiz-/Kühlleistung und/oder Warmwasserleistung beeinträchtigt; Systemverbund: Verhalten der Wärmepumpe im Systemverbund abhängig von weiteren anliegenden Meldungen"
   },
   {
    "code": "F.765",
    "titel": "Kommunikationsfehler zu weiterem CAN-BUS-Teilnehmer",
    "ursache": [
     "Kommunikationsfehler zu weiterem CAN-BUS-Teilnehmer"
    ],
    "hinweis": "Verhalten der Anlage: Heiz-/Kühlleistung und/oder Warmwasserleistung beeinträchtigt; Keine Wohnungslüftung; Keine Nutzung des Eigenstroms über Stromspeicher Folgende CAN-BUS-Anschlüsse prüfen:; Anschluss X8.1 bis X8.3 an Stecker 91 am Elektronikmodul HPMU; Wandhängende Inneneinheit: Anschluss an Geräteunterseite, 6-polige Anschlussbuchse links, Klemmen 1.CAN L bis 3.CAN H Bodenstehende Inneneinheit: Anschluss an Lüsterklemmen für BUS-Verbindungen, Klemmen 91.CAN L bis 91.CAN H; Anschluss an den weiteren CAN-BUS-Teilnehmern prüfen."
   },
   {
    "code": "F.770",
    "titel": "Unterbrechung Vorlauftemperatursensor Sekundärkreis",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Sekundärkreis nach Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.771",
    "titel": "Kurzschluss Vorlauftemperatursensor Sekundärkreis",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Sekundärkreis nach Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.772",
    "titel": "Unterbrechung Verdichterölsumpftemperatursensor",
    "ursache": [
     "Unterbrechung Ölsumpftemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis nur bei Außentemperaturen > 5 °C in Betrieb"
   },
   {
    "code": "F.773",
    "titel": "Kurzschluss Verdichterölsumpftemperatursensor",
    "ursache": [
     "Kurzschluss Ölsumpftemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis nur bei Außentemperaturen > 5 °C in Betrieb"
   },
   {
    "code": "F.788",
    "titel": "Unterbrechung 4/3-Wege-Ventil",
    "ursache": [
     "Störung Ansteuerung und/oder elektrische Versorgung 4/3-Wege-Ventil"
    ],
    "hinweis": "Verhalten der Anlage: Keine Raumbeheizung/-kühlung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.790",
    "titel": "Mechanischer Defekt 4/3-Wege-Ventil",
    "ursache": [
     "Mechanischer Defekt am 4/3-Wege-Ventil, z. B. Ventil- 2. Spannung U zwischen X1.2 und X1.4 am Elektronikfinger beschädigt oder Bruch im Führungsschaft"
    ],
    "hinweis": "Verhalten der Anlage: Keine Raumbeheizung/-kühlung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.791",
    "titel": "Ausfall Heizwasser-Durchlauferhitzer Phase 1",
    "ursache": [
     "Spannungsversorgung für Phase 1 des Heizwasser-Durchlauferhitzers nicht vorhanden"
    ],
    "hinweis": "Verhalten der Anlage: Phase 1 des Heizwasser-Durchlauferhitzers nicht verfügbar"
   },
   {
    "code": "F.792",
    "titel": "Ausfall Heizwasser-Durchlauferhitzer Phase 2",
    "ursache": [
     "Spannungsversorgung für Phase 2 des Heizwasser-Durchlauferhitzers nicht vorhanden"
    ],
    "hinweis": "Verhalten der Anlage: Phase 2 des Heizwasser-Durchlauferhitzers nicht verfügbar"
   },
   {
    "code": "F.793",
    "titel": "Ausfall Heizwasser-Durchlauferhitzer Phase 3",
    "ursache": [
     "Spannungsversorgung für Phase 3 des Heizwasser-Durchlauferhitzers nicht vorhanden"
    ],
    "hinweis": "Verhalten der Anlage: Phase 3 des Heizwasser-Durchlauferhitzers nicht verfügbar"
   },
   {
    "code": "F.797",
    "titel": "Mechanischer Defekt Umwälzpumpe Heizkreis 1",
    "ursache": [
     "Mechanischer Defekt an Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1, z. B. Laufrad blockiert"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1 ist aus.; Keine Raumbeheizung Heiz-/Kühlkreis 1; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.798",
    "titel": "Mechanischer Defekt Umwälzpumpe Heizkreis 2",
    "ursache": [
     "Mechanischer Defekt Umwälzpumpe Heizkreis 2"
    ],
    "hinweis": "Verhalten der Anlage: Heizkreispumpe Heiz-/Kühlkreis 2 ist aus. Keine Raumbeheizung Heiz-/Kühlkreis 2"
   },
   {
    "code": "F.799",
    "titel": "Elektrischer Fehler Umwälzpumpe Heizkreis 1",
    "ursache": [
     "Elektrischer Defekt an Sekundärpumpe/Heizkreis- pumpe Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1 ist aus. Statusanzeige an Umwälzpumpe, LED leuchtet rot.; Keine Raumbeheizung Heiz-/Kühlkreis 1; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.800",
    "titel": "Elektrischer Fehler Umwälzpumpe Heizkreis 2",
    "ursache": [
     "Elektrischer Defekt an Heizkreispumpe Heiz-/Kühlkreis 2"
    ],
    "hinweis": "Verhalten der Anlage: Heizkreispumpe Heiz-/Kühlkreis 2 ist aus. Statusanzeige an Umwälzpumpe, LED leuchtet rot. Keine Raumbeheizung Heiz-/Kühlkreis 2"
   },
   {
    "code": "F.801",
    "titel": "Fehlfunktion Ventil Kältekreisumkehr",
    "ursache": [
     "Fehlfunktion Ventil Kältekreisumkehr"
    ],
    "hinweis": "Verhalten der Anlage: Störung Außeneinheit, keine Kältekreisumkehr"
   },
   {
    "code": "F.808",
    "titel": "Fehler unterer Ventilator",
    "ursache": [
     "Unterer Ventilator läuft nicht, Außeneinheit ggf. an ungünstigem Ort aufgestellt."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.812",
    "titel": "Fehler oberer Ventilator",
    "ursache": [
     "Oberer Ventilator läuft nicht."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.819",
    "titel": "Unterbrechung Expansionsventil 1",
    "ursache": [
     "Unterbrechung elektronisches Expansionsventil 1"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.820",
    "titel": "Unterbrechung Expansionsventil 2",
    "ursache": [
     "Unterbrechung elektronisches Expansionsventil 2"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.823",
    "titel": "Kurzschluss Expansionsventil 1",
    "ursache": [
     "Kurzschluss elektronisches Expansionsventil 1"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.824",
    "titel": "Kurzschluss Expansionsventil 2",
    "ursache": [
     "Kurzschluss elektronisches Expansionsventil 2"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.830",
    "titel": "Fehler Stromsensor Inverter",
    "ursache": [
     "Fehler Stromsensor Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.831",
    "titel": "Fehler Stromsensor Leistungsfaktor-Korrekturfilter (PFC) Inverter",
    "ursache": [
     "Störung Stromsensor Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.832",
    "titel": "Invertertemperatursensor (IPM) defekt",
    "ursache": [
     "Invertertemperatursensor (IPM) defekt"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.833",
    "titel": "Fehler Temperatursensor Leistungsfaktor-Korrekturfilter (PFC) Inverter",
    "ursache": [
     "Fehler Temperatursensor Leistungsfaktor-Korrekturfilter (PFC) Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.834",
    "titel": "Inverter netzseitiger Phasenfehler",
    "ursache": [
     "Spannungsversorgung am Inverter fehlerhaft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.835",
    "titel": "Inverter Parametrierung fehlerhaft",
    "ursache": [
     "Falscher Verdichter eingebaut"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.836",
    "titel": "Laststrom Inverter zu hoch (Überstrom)",
    "ursache": [
     "Laststrom Inverter zu hoch (Überstrom):",
     "Kurzschluss zwischen den Phasen",
     "Blockierter Rotor des Verdichters"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.837",
    "titel": "Inverter elektrischer Phasenanschluss an Verdichter fehlerhaft",
    "ursache": [
     "Spannungsversorgung am Inverter fehlerhaft, 1 oder mehrere Phasen der Netzanschlussleitung nicht angeschlossen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.838",
    "titel": "Inverter Ansteuerung fehlerhaft",
    "ursache": [
     "Ansteuerung Inverter fehlerhaft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.839",
    "titel": "Verdichter blockiert",
    "ursache": [
     "Verdichter läuft nicht an."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.840",
    "titel": "Inverter Phasenströme an Verdichter unsymmetrisch",
    "ursache": [
     "Schwankende Leistungsaufnahme Verdichter, Differenz der min und max Phasenströme > 4 A Ggf. Verdichtergeräusche"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich, Verdichter nicht verfügbar"
   },
   {
    "code": "F.841",
    "titel": "Verdichterdrehmoment zu hoch",
    "ursache": [
     "Anzugsdrehmoment Verdichter zu hoch",
     "Zu hohe Leistungsaufnahme Verdichter"
    ],
    "hinweis": "Verhalten der Anlage: Verdichter läuft ungleichmäßig."
   },
   {
    "code": "F.842",
    "titel": "Kurzschluss Inverter internes Leistungsmodul",
    "ursache": [
     "Kurzschluss Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich, Verdichter nicht verfügbar"
   },
   {
    "code": "F.843",
    "titel": "Inverter Überstromabschaltung Leistungsfaktor-Korrekturfilter (PFC)",
    "ursache": [
     "Spannung am Inverter zu hoch"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.844",
    "titel": "Inverter Fehler interne Referenzspannung",
    "ursache": [
     "Interner Fehler Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Anforderung der Wärmepumpe nicht möglich; Verdichter aus"
   },
   {
    "code": "F.845",
    "titel": "Inverter Parametrierung fehlerhaft",
    "ursache": [
     "Falscher Inverter eingebaut oder Inverter falsch konfiguriert"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.846",
    "titel": "Inverter Verdichterdrehfeld gegenläufig",
    "ursache": [
     "Inverter Verdichterdrehfeld gegenläufig"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.847",
    "titel": "Stromsensor Inverter erkennt gleichbleibenden Verdichterstrom",
    "ursache": [
     "Stromsensor Inverter erkennt gleichbleibenden Verdichterstrom."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden. Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.864",
    "titel": "Abtauen nicht erfolgreich beendet",
    "ursache": [
     "Abtauvorgang 9-mal abgebrochen"
    ],
    "hinweis": "Verhalten der Anlage: Kein Abtauen; Verdichter kann nicht eingeschaltet werden."
   },
   {
    "code": "F.865",
    "titel": "Kältekreis Hochdruckabschaltung",
    "ursache": [
     "Hochdruckstörung:",
     "Luft im Sekundärkreis",
     "Sekundärkreis oder integrierter Heiz-/Kühlkreis"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.866",
    "titel": "Kältekreis Niederdruckabschaltung",
    "ursache": [
     "Niederdruckstörung:",
     "Kältemittel fehlt.",
     "Verdampfer verschmutzt",
     "Ventilator blockiert oder defekt"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.875",
    "titel": "Kommunikationsfehler zu verbundenem Hauptgerät",
    "ursache": [
     "Kommunikationsfehler zur (Führungs-)Wärmepumpe (Hauptgerät)"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.876",
    "titel": "Unterbrechung Kombisensor Volumenstrom/Temperatur",
    "ursache": [
     "Unterbrechung Volumenstromsensor"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe aus"
   },
   {
    "code": "F.881",
    "titel": "Sicherheitsabschaltung Kältekreis",
    "ursache": [
     "Typen bis ...A13: Sicherheitsabschaltung Kältekreis"
    ],
    "hinweis": "Verhalten der Anlage: Typen bis ...A13: Kältekreis geht nicht in Betrieb.; Typen ...A16 bis ...A19: Kältekreis verriegelt, entriegeln nicht möglich."
   },
   {
    "code": "F.909",
    "titel": "Keine Informationen zum Viessmann Energiemanagement (HEMS)",
    "ursache": [
     "Fehlende Konfiguration für Energiezähler bei Inbetriebnahme"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.910",
    "titel": "Mehrere Hauptgeräte erkannt",
    "ursache": [
     "Zusätzlich zur (Führungs-)Wärmepumpe (Hauptgerät) wurde ein weiteres Viessmann Gerät als Hauptgerät konfiguriert."
    ],
    "hinweis": "Verhalten der Anlage: Mehrere Hauptgeräte im CAN-BUS-System erkannt"
   },
   {
    "code": "F.912",
    "titel": "Inverter Innenraumtemperatursensor fehlerhaft",
    "ursache": [
     "Störung Innenraumtemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.923",
    "titel": "Daten Energiezähler 1 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.924",
    "titel": "Daten Energiezähler 2 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.925",
    "titel": "Daten Energiezähler 3 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.926",
    "titel": "Daten Energiezähler 4 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.927",
    "titel": "Daten Energiezähler 5 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.928",
    "titel": "Daten Energiezähler 6 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.929",
    "titel": "Daten Energiezähler 7 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 7 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.930",
    "titel": "Daten Energiezähler 8 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 8 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.931",
    "titel": "Daten Energiezähler 9 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 9 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.932",
    "titel": "Daten Energiezähler 10 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 10 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.933",
    "titel": "Daten Energiezähler 11 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 11 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.934",
    "titel": "Daten Energiezähler 12 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 12 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.935",
    "titel": "Daten Energiezähler 13 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 13 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.936",
    "titel": "Daten Energiezähler 14 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 14 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.937",
    "titel": "Daten Energiezähler 15 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 15 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.938",
    "titel": "Daten Wechselrichter 1 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 1 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.939",
    "titel": "Daten Wechselrichter 2 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 2 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.940",
    "titel": "Daten Wechselrichter 3 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 3 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.941",
    "titel": "Daten Wechselrichter 4 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 4 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.942",
    "titel": "Daten Wechselrichter 5 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 5 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.943",
    "titel": "Daten Wechselrichter 6 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 6 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.944",
    "titel": "Daten Verbraucher 1 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.945",
    "titel": "Daten Verbraucher 2 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.946",
    "titel": "Daten Verbraucher 3 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.947",
    "titel": "Daten Verbraucher 4 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.948",
    "titel": "Daten Verbraucher 5 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.949",
    "titel": "Daten Verbraucher 6 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.950",
    "titel": "Daten Verbraucher 7 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 7 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.951",
    "titel": "Daten Verbraucher 8 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 8 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.952",
    "titel": "Daten Verbraucher 9 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 9 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.953",
    "titel": "Daten Verbraucher 10 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 10 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.954",
    "titel": "Daten Verbraucher 11 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 11 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.955",
    "titel": "Daten Verbraucher 12 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 12 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.956",
    "titel": "Daten Verbraucher 13 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 13 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.957",
    "titel": "Daten Verbraucher 14 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 14 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.958",
    "titel": "Daten Verbraucher 15 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 15 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.959",
    "titel": "Daten Erzeuger 1 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.960",
    "titel": "Daten Erzeuger 2 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.961",
    "titel": "Daten Erzeuger 3 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.962",
    "titel": "Daten Erzeuger 4 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.963",
    "titel": "Daten Erzeuger 5 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.964",
    "titel": "Daten Erzeuger 6 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar Mögliche Erzeuger:; Photovoltaikanlage mit CAN-BUS-Verbindung zum Energiezähler; Photovoltaikanlage mit CAN-BUS-Verbindung zu Vitocharge VX3; Photovoltaikanlage mit Verbindung über Solar-Log Base Vi Gateway"
   },
   {
    "code": "F.965",
    "titel": "Daten Batteriemodul 1 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.966",
    "titel": "Daten Batteriemodul 2 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.967",
    "titel": "Daten Batteriemodul 3 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.968",
    "titel": "Daten Batteriemodul 4 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.969",
    "titel": "Daten Batteriemodul 5 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.970",
    "titel": "Daten Batteriemodul 6 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.983",
    "titel": "Inverter EEPROM fehlerhaft",
    "ursache": [
     "Interne Störung Inverter, Fehler EEPROM"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.984",
    "titel": "Mehrfacher elektrischer Fehler Ansteuerung elektronisches Expansionsventil 1",
    "ursache": [
     "Störung Ansteuerung elektronisches Expansionsventil 1:",
     "Stator des Expansionsventils 1 defekt",
     "Expansionsventil 1 in Stellung „Offen“ blockiert",
     "Expansionsventil 1 verstopft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.985",
    "titel": "Mehrfacher elektrischer Fehler Ansteuerung elektronisches Expansionsventil 2",
    "ursache": [
     "Störung Ansteuerung elektronisches Expansionsventil 2:",
     "Stator des Expansionsventils 2 defekt",
     "Expansionsventil 2 in Stellung „Offen“ blockiert",
     "Expansionsventil 2 verstopft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.990",
    "titel": "Kurzschluss Temperatursensor hydraulische Weiche",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor hydraulische Weiche"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärkreis im ungeregelten Betrieb"
   },
   {
    "code": "F.991",
    "titel": "Unterbrechung Temperatursensor hydraulische Weiche",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor hydraulische Weiche"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärkreis im ungeregelten Betrieb"
   },
   {
    "code": "F.992",
    "titel": "Kurzschluss Temperatursensor Heiz-/Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor Heiz-/Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung/Kühlung des externen Heiz-/Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.993",
    "titel": "Unterbrechung Temperatursensor Heiz-/Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor Heiz-/Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung/Kühlung des externen Heiz-/Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.994",
    "titel": "Kurzschluss Temperatursensor Heizwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor Heizwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung des externen Heizwasser-Pufferspeichers"
   },
   {
    "code": "F.995",
    "titel": "Unterbrechung Temperatursensor Heizwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor Heizwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung des externen Heizwasser-Pufferspeichers"
   },
   {
    "code": "F.996",
    "titel": "Kurzschluss Temperatursensor Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kühlung des externen Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.997",
    "titel": "Unterbrechung Temperatursensor Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kühlung des externen Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.998",
    "titel": "Kommunikationsfehler Kältekreisregler zu EHCU/Volumenstromsignal",
    "ursache": [
     "Signalstörung Volumenstromsensor",
     "Keine Kommunikation zwischen Elektronikmo-"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.1006",
    "titel": "Startzähler Wärmepumpe überschritten",
    "ursache": [
     "Max. Anzahl für folgende Ereignisse überschritten:",
     "Heizbetrieb:"
    ],
    "hinweis": "Verhalten der Anlage: Anlage verriegelt"
   },
   {
    "code": "F.1007",
    "titel": "Wärmepumpe verriegelt",
    "ursache": [
     "Wärmepumpe verriegelt"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis verriegelt ! Austretendes Kältemittel führt zu Umweltschäden. Kältekreis nicht mehrmals in kurzen Abständen entriegeln."
   },
   {
    "code": "F.1008",
    "titel": "Anzahl unterstützter Geräte an Hauptsteuergerät überschritten",
    "ursache": [
     "Anzahl unterstützter Geräte an Hauptsteuergerät überschritten"
    ],
    "hinweis": "Verhalten der Anlage: Der zuletzt angeschlossene weitere CAN-BUS-Teilnehmer wird nicht erkannt von der (Führungs-)Wärmepumpe (Hauptgerät)."
   },
   {
    "code": "F.1009",
    "titel": "Fehler elektrische Verdichterheizung Wärmepumpe",
    "ursache": [
     "Störung Ölsumpfheizung"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1010",
    "titel": "Störung Wasserdrucksensor",
    "ursache": [
     "Störung Wasserdrucksensor (Heizwasser)"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1011",
    "titel": "Störung Hochdrucksensor Kältekreis",
    "ursache": [
     "Störung Hochdrucksensor",
     "Weitere Meldungen: A.82, A.93"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1012",
    "titel": "Störung Niederdrucksensor Kältekreis",
    "ursache": [
     "Störung Niederdrucksensor",
     "Weitere Meldungen: A.82, A.94"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1034",
    "titel": "Kommunikationsstörung externer CAN-BUS",
    "ursache": [
     "Kurzschluss externer CAN-BUS",
     "Anschlüsse 91.CAN L/91.CAN H vertauscht"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Regelbetrieb"
   },
   {
    "code": "F.1035",
    "titel": "Kommunikationsstörung interner CAN-BUS",
    "ursache": [
     "Kurzschluss interner CAN-BUS",
     "Anschlüsse 72.CAN L/72.CAN H vertauscht"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Regelbetrieb"
   },
   {
    "code": "F.1045",
    "titel": "Fehler externer Wärme-/Kälteerzeuger 1",
    "ursache": [
     "Störung externer Wärmeerzeuger"
    ],
    "hinweis": "Verhalten der Anlage: Externer Wärmeerzeuger nicht betriebsbereit"
   },
   {
    "code": "F.1049",
    "titel": "Fehlfunktion externes 3/2-Wege-Mischventil Bivalenzbetrieb",
    "ursache": [
     "Fehlfunktion externes 3/2-Wege-Mischventil Bivalenzbetrieb"
    ],
    "hinweis": "Verhalten der Anlage: Externer Wärmeerzeuger nicht betriebsbereit Weitere Meldung: A.109, falls innerhalb von 60 min der Vorlauftemperatur-Sollwert nicht erreicht wird."
   },
   {
    "code": "F.1050",
    "titel": "Kurzschluss Temperatursensor externer Wärme-/Kälteerzeuger 1",
    "ursache": [
     "Kurzschluss Kesseltemperatursensor externer Wärmeerzeuger"
    ],
    "hinweis": "Verhalten der Anlage: Ungeregelter Betrieb des externen Wärmeerzeugers"
   },
   {
    "code": "F.1051",
    "titel": "Unterbrechung Temperatursensor externer Wärme-/Kälteerzeuger 1",
    "ursache": [
     "Unterbrechung Kesseltemperatursensor externer Wärmeerzeuger"
    ],
    "hinweis": "Verhalten der Anlage: Ungeregelter Betrieb des externen Wärmeerzeugers"
   },
   {
    "code": "F.1054",
    "titel": "Maximaltemperatur externer Wärme-/Kälteerzeuger 1 überschritten",
    "ursache": [
     "Max. Kesselwassertemperatur des externen Wärmeerzeugers überschritten"
    ],
    "hinweis": "Verhalten der Anlage: Externer Wärmeerzeuger nicht betriebsbereit Weitere Meldung: A.110"
   },
   {
    "code": "F.1056",
    "titel": "Defektes Relais Inverter Zwischenkreis",
    "ursache": [
     "Relais Inverter defekt"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe aus"
   },
   {
    "code": "F.1057",
    "titel": "Störung Hochdrucksensor Kältekreis",
    "ursache": [
     "Störung Hochdrucksensor"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe aus"
   },
   {
    "code": "F.1074",
    "titel": "Druckdifferenz zu gering für Kältekreisumkehr",
    "ursache": [
     "Unzulässige Druckschwankungen im Kältekreis Weitere Meldung: I.129, 3-mal"
    ]
   },
   {
    "code": "F.1076",
    "titel": "Verdichterstartzähler mit zu niedriger Öltemperatur überschritten",
    "ursache": [
     "Thermische Überlastung des Verdichters:",
     "Druck im Kältekreis zu gering",
     "Viskosität des Verdichteröls zu gering"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis verriegelt"
   },
   {
    "code": "F.1077",
    "titel": "Wiederholte Verdichter Mindestlaufzeit Verletzung",
    "ursache": [
     "Mindestlaufzeit des Verdichters wurde nicht erreicht."
    ],
    "hinweis": "Verhalten der Anlage: Wiederholter Abbruch des Verdichterstarts Kältekreis verriegelt"
   },
   {
    "code": "F.1078",
    "titel": "Wiederholt zu geringer Volumenstrom bei Verdichteranlauf",
    "ursache": [
     "Sekundärseitiger Mindestvolumenstrom in der Außeneinheit nicht erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis verriegelt"
   },
   {
    "code": "F.1080",
    "titel": "Verdampfertemperatur zu niedrig",
    "ursache": [
     "Verdampfertemperatur zu niedrig"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1105",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 1 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 1 nicht verfügbar"
   },
   {
    "code": "F.1106",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 2 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 2 nicht verfügbar"
   },
   {
    "code": "F.1107",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 3 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 3 nicht verfügbar"
   },
   {
    "code": "F.1108",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 4 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 4 nicht verfügbar"
   },
   {
    "code": "F.1129",
    "titel": "Störung am Wechselrichter",
    "ursache": [
     "Störung am Wechselrichter eines anderen Herstellers"
    ],
    "hinweis": "Verhalten der Anlage: Inverter schützt angeschlossene Komponenten durch Regelung der Stromzufuhr (abgesicherter Betrieb)."
   },
   {
    "code": "F.1130",
    "titel": "Keine Verbindung zum Datenlogger",
    "ursache": [
     "Keine Verbindung des Viessmann Energiemanagements (HEMS) zum Datenlogger (anderer Hersteller, z. B. Solar-Log)"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkte Funktion des Viessmann Energiemanagements (HEMS); Inverter schützt angeschlossene Komponenten durch Regelung der Stromzufuhr (abgesicherter Betrieb)."
   },
   {
    "code": "F.1131",
    "titel": "Netzwerkstörung (LAN)",
    "ursache": [
     "Netzwerkstörung (LAN) Keine Verbindung des Viessmann Energiemanagements (HEMS) zum externen Photovoltaik-Gateway, z. B. Solar-Log Base Vi Gateway"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkte Funktion des Viessmann Energiemanagements (HEMS); Inverter schützt angeschlossene Komponenten durch Regelung der Stromzufuhr (abgesicherter Betrieb)."
   },
   {
    "code": "F.1132",
    "titel": "Spitzenleistung des Wechselrichters zu gering",
    "ursache": [
     "Spitzenleistung des Wechselrichters zu gering"
    ],
    "hinweis": "Verhalten der Anlage: Die Optimierungsfunktionen des Viessmann Energiemanagements (HEMS) sind deaktiviert, aber für Vitocharge VX3 konfiguriert."
   },
   {
    "code": "F.1140",
    "titel": "Führungs-Wärmepumpe aus",
    "ursache": [
     "Keine Netzspannung",
     "Führungs-Wärmepumpe (Hauptgerät) ist ausge-"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.1172",
    "titel": "Inverter unsymmetrische Verdichterströme detektiert",
    "ursache": [
     "Phasen des Verdichters ungleichmäßig belastet"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1173",
    "titel": "Maximale Anzahl der Inverter Sicherheitsabschaltungen Interlock Eingang 1 erreicht",
    "ursache": [
     "Max. zulässige Anzahl der Abschaltvorgänge durch Hochdruckwächter PSH erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter aus"
   },
   {
    "code": "F.1174",
    "titel": "Erzwungene Sicherheitsabschaltung Verdichter - Interlock Eingang 2 aktiv",
    "ursache": [
     "Max. zulässige Anzahl der Abschaltvorgänge durch Sicherheitsschaltkreis des Inverters erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1175",
    "titel": "Maximale Anzahl der Inverter Sicherheitsabschaltungen Interlock Eingang 2 erreicht",
    "ursache": [
     "Max. zulässige Anzahl der Abschaltvorgänge durch Schutztemperaturbegrenzer erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1179",
    "titel": "Interne Sicherheitsabschaltung Inverter durch netzseitigen Phasenfehler",
    "ursache": [
     "Ausfall einer Phase für Spannung im Zwischenkreis Inverter, starker Anstieg dieser Spannung"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1180",
    "titel": "Inverter sicherheitsrelevanter interner Erdungsfehler",
    "ursache": [
     "Erdungsfehler",
     "Messfehler im Schaltkreis Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1181",
    "titel": "Sicherheitsabschaltung Verdichter durch überlagerten Gleichstrom",
    "ursache": [
     "Max. Strommittelwert länger als 10 s um 10 % des Nennstroms überschritten"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1182",
    "titel": "Sicherheitsabschaltung thermischer Überlastschutz Verdichter",
    "ursache": [
     "Überhitzung Verdichter, obwohl Verdichtermotor nicht blockiert"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar; Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1184",
    "titel": "Fehler Netzspannungsmessung Inverter",
    "ursache": [
     "Messfehler Wechselspannung im Schaltkreis Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1186",
    "titel": "Offsetfehler Stromsensor Inverter",
    "ursache": [
     "Interner Inverterfehler"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1187",
    "titel": "Fehler Stromsensor Inverter außerhalb des gültigen Bereichs",
    "ursache": [
     "Stromwert des Inverters liegt außerhalb des zulässigen Messbereichs."
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1191",
    "titel": "Fehler Sensor Interlock Eingang 1",
    "ursache": [
     "Interner Fehler im Sicherheitsschaltkreis Inverter",
     "Fehlerhafter Anschluss am Eingang für den Sicher-"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1192",
    "titel": "Fehler Sensor Interlock Eingang 2",
    "ursache": [
     "Interner Fehler im Sicherheitsschaltkreis Inverter",
     "Fehlerhafter Anschluss am Eingang für den Sicher-"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter ausgeschaltet"
   },
   {
    "code": "F.1194",
    "titel": "Inverter Überstrom internes Leistungsmodul",
    "ursache": [
     "Max. zulässiger Laststrom Inverter wurde überschritten."
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1195",
    "titel": "Fehler Überlast Inverter",
    "ursache": [
     "Erhöhte Stromaufnahme des Inverters über die max. zulässige Dauer"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1196",
    "titel": "Fehler Analog/Digital-Umsetzer Inverter",
    "ursache": [
     "Fehler im Mikrocontroller des Inverters"
    ],
    "hinweis": "Verhalten der Anlage: Inverter schützt Verdichter durch Regelung der Stromzufuhr (abgesicherter Betrieb).; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1216",
    "titel": "Kommunikationsverlust zur Führungs-Wärmepumpe",
    "ursache": [
     "Keine Netzspannung",
     "Führungs-Wärmepumpe ist ausgeschaltet.",
     "Führungs-Wärmepumpe wurde nicht korrekt in"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.1217",
    "titel": "Kommunikationsverlust zur Folge-Wärmepumpe",
    "ursache": [
     "Keine Netzspannung",
     "Folge-Wärmepumpe ist ausgeschaltet.",
     "Folge-Wärmepumpe wurde nicht korrekt in Betrieb"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.1254",
    "titel": "Sicherheitsabschaltung thermischer Überlastschutz Verdichter bei mehrfachem Anlau-",
    "ursache": [
     "Thermische Überlastung Verdichter nach mehrfachem Anlaufen"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter ausgeschaltet"
   },
   {
    "code": "F.1259",
    "titel": "Modbus Kommunikationsstörung Kältekreisregler (VCMU) zu Inverter",
    "ursache": [
     "Keine Kommunikation zwischen Inverter und Wärmepumpenregelung"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   }
  ]
 },
 "viessmann-vitocal-250-a-251-a06": {
  "quelle": {
   "titel": "Viessmann Serviceanleitung für die Fachkraft: Viessmann One Base, Systemkonfiguration und Diagnose für Wärmepumpen (6200041 DE 7/2024), Kapitel Störungsmeldungen",
   "url": "https://community.viessmann.de/viessmann/attachments/viessmann/customers-heatpump-hybrid/146266/1/6200041VSA00006_1.pdf"
  },
  "stand": "7/2024",
  "hinweis": "Gilt für Wärmepumpen mit Viessmann One Base (u. a. Vitocal 250-A). Welche Meldungen auftreten, hängt von der Anlage ab. Ausführliche Maßnahmen je Code stehen in der Serviceanleitung. Die Serviceanleitung Viessmann One Base gilt für alle Baugrößen der Vitocal 250-A.",
  "codes": [
   {
    "code": "F.1",
    "titel": "Unterbrechung Vorlauftemperatursensor",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Sekundärkreis/Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.2",
    "titel": "Kurzschluss Vorlauftemperatursensor",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Sekundärkreis/ Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.3",
    "titel": "Unterbrechung Rücklauftemperatursensor",
    "ursache": [
     "Unterbrechung Rücklauftemperatursensor Sekundärkreis"
    ],
    "hinweis": "Verhalten der Anlage: Kein Abtauen; Keine Raumkühlung"
   },
   {
    "code": "F.4",
    "titel": "Kurzschluss Rücklauftemperatursensor",
    "ursache": [
     "Kurzschluss Rücklauftemperatursensor Sekundärkreis"
    ],
    "hinweis": "Verhalten der Anlage: Kein Abtauen; Keine Raumkühlung"
   },
   {
    "code": "F.7",
    "titel": "Unterbrechung Speichertemperatursensor",
    "ursache": [
     "Unterbrechung Speichertemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Nur Raumbeheizung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.8",
    "titel": "Kurzschluss Speichertemperatursensor",
    "ursache": [
     "Kurzschluss Speichertemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Nur Raumbeheizung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.13",
    "titel": "Unterbrechung Außentemperatursensor",
    "ursache": [
     "Unterbrechung Außentemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Zur Berechnung des Vorlauftemperatur-Sollwerts wird ein Außentemperaturwert von 0 °C verwendet."
   },
   {
    "code": "F.14",
    "titel": "Kurzschluss Außentemperatursensor",
    "ursache": [
     "Kurzschluss Außentemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Zur Berechnung des Vorlauftemperatur-Sollwerts wird ein Außentemperaturwert von 0 °C verwendet."
   },
   {
    "code": "F.33",
    "titel": "Unterbrechung Primäreintrittstemperatursensor Wärmepumpe",
    "ursache": [
     "Unterbrechung Lufteintrittstemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.34",
    "titel": "Kurzschluss Primäreintrittstemperatursensor Wärmepumpe",
    "ursache": [
     "Kurzschluss Lufteintrittstemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.74",
    "titel": "Hydraulischer Anlagendruck zu niedrig",
    "ursache": [
     "Hydraulischer Anlagendruck zu niedrig"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.75",
    "titel": "Kein Volumenstrom im Hydraulikkreis",
    "ursache": [
     "Kein Volumenstrom im Sekundärkreis",
     "Volumenstromsensor defekt",
     "Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.78",
    "titel": "Keine Kommunikation mit Bedienteil",
    "ursache": [
     "Keine Kommunikation mit Bedienteil"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe im Regelbetrieb; Keine Kommunikation zwischen Bedieneinheit HMI und Elektronikmodul HPMU"
   },
   {
    "code": "F.87",
    "titel": "Überdruck Anlage",
    "ursache": [
     "Hydraulischer Anlagendruck zu hoch"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe auf Störung"
   },
   {
    "code": "F.91",
    "titel": "Kommunikationsfehler DIO",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul DIO"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe im Regelbetrieb; Elektronikmodul DIO im Notbetrieb"
   },
   {
    "code": "F.92",
    "titel": "Kommunikationsfehler ADIO",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul ADIO"
    ],
    "hinweis": "Verhalten der Anlage: Diagnose; Wärmepumpe im Regelbetrieb; Elektronikmodul ADIO im Notbetrieb"
   },
   {
    "code": "F.100",
    "titel": "Spannungsfehler PlusBus",
    "ursache": [
     "Spannungsfehler PlusBus: < 10 V"
    ],
    "hinweis": "Verhalten der Anlage: Am PlusBus angeschlossene Elektronikmodule im Notbetrieb; Keine Kommunikation über PlusBus möglich"
   },
   {
    "code": "F.101",
    "titel": "Kurzschluss PlusBus",
    "ursache": [
     "Kurzschluss PlusBus"
    ],
    "hinweis": "Verhalten der Anlage: Am PlusBus angeschlossene Elektronikmodule im Notbetrieb; Keine Kommunikation über PlusBus möglich; Ggf. liegen weitere Störungsmeldungen vor: F.91, F."
   },
   {
    "code": "F.111",
    "titel": "Unterbrechung Flüssiggastemperatursensor Heizen",
    "ursache": [
     "Unterbrechung Flüssiggastemperatursensor Heizen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.112",
    "titel": "Kurzschluss Flüssiggastemperatursensor Heizen",
    "ursache": [
     "Kurzschluss Flüssiggastemperatursensor Heizen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.117",
    "titel": "Unterbrechung Sauggastemperatursensor Verdampfer",
    "ursache": [
     "Unterbrechung Sauggastemperatursensor Verdampfer"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.118",
    "titel": "Kurzschluss Sauggastemperatursensor Verdampfer",
    "ursache": [
     "Kurzschluss Sauggastemperatursensor Verdampfer"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.121",
    "titel": "Fehler Kommunikation Wechselrichter",
    "ursache": [
     "Keine Kommunikation zwischen Inverter und Wärmepumpenregelung"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.123",
    "titel": "Unterbrechung Flüssiggastemperatursensor Verflüssiger",
    "ursache": [
     "Unterbrechung Flüssiggastemperatursensor Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.124",
    "titel": "Kurzschluss Flüssiggastemperatursensor Verflüssiger",
    "ursache": [
     "Kurzschluss Flüssiggastemperatursensor Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.134",
    "titel": "Kommunikationsfehler Inverter",
    "ursache": [
     "Kommunikationsfehler Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Diagnose Regelbetrieb"
   },
   {
    "code": "F.147",
    "titel": "Unterbrechung Sauggastemperatursensor Verdichter",
    "ursache": [
     "Unterbrechung Sauggastemperatursensor Verdichter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.148",
    "titel": "Kurzschluss Sauggastemperatursensor Verdichter",
    "ursache": [
     "Kurzschluss Sauggastemperatursensor Verdichter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.149",
    "titel": "Unterbrechung Flüssiggastemperatursensor Kühlen",
    "ursache": [
     "Unterbrechung Flüssiggastemperatursensor Kühlen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis im Regelbetrieb mit Ersatzwerten"
   },
   {
    "code": "F.150",
    "titel": "Kurzschluss Flüssiggastemperatursensor Kühlen",
    "ursache": [
     "Kurzschluss Flüssiggastemperatursensor Kühlen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis im Notbetrieb mit Ersatzwerten"
   },
   {
    "code": "F.151",
    "titel": "Unterbrechung Heißgastemperatursensor",
    "ursache": [
     "Unterbrechung Heißgastemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.152",
    "titel": "Kurzschluss Heißgastemperatursensor",
    "ursache": [
     "Kurzschluss Heißgastemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.155",
    "titel": "Fehler Elektronisches Expansionsventil 1",
    "ursache": [
     "Vorübergehende Abweichung der Stellung des elektronischen Expansionsventils 1"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb"
   },
   {
    "code": "F.156",
    "titel": "Fehler Elektronisches Expansionsventil 2",
    "ursache": [
     "Vorübergehende Abweichung der Stellung des elektronischen Expansionsventils 2"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb"
   },
   {
    "code": "F.160",
    "titel": "Kommunikationsstörung CAN-BUS",
    "ursache": [
     "Kommunikationsstörung CAN-BUS"
    ],
    "hinweis": "Verhalten der Anlage: Anzeige an Bedieneinheit HMI: „Verbindungsfehler“. Keine Kommunikation zwischen Bedieneinheit HMI und Elektronikmodul HPMU."
   },
   {
    "code": "F.425",
    "titel": "Zeitsynchronisierung fehlgeschlagen",
    "ursache": [
     "Zeitsynchronisierung nicht möglich, da Batteriespannung im Elektronikmodul HPMU zu niedrig"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe im Regelbetrieb; Keine Berechnung der Energiebilanz"
   },
   {
    "code": "F.430",
    "titel": "Kommunikationsfehler Gateway",
    "ursache": [
     "Kommunikationsfehler Gateway (WAGO KNX/TP)"
    ],
    "hinweis": "Verhalten der Anlage: Betrieb mit internen Sollwertvorgaben der Wärmepumpenregelung"
   },
   {
    "code": "F.431",
    "titel": "Kommunikationsfehler KNX",
    "ursache": [
     "Interner Fehler am Gateway (WAGO KNX/TP)"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kommunikation mit Gebäudeleittechnik-System"
   },
   {
    "code": "F.454",
    "titel": "Falsche Softwareversion",
    "ursache": [
     "Falsche Softwareversion für die Elektronikmodule und/oder den Kältekreisregler"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis wird verriegelt."
   },
   {
    "code": "F.472",
    "titel": "Kommunikation Energiezähler unterbrochen",
    "ursache": [
     "Kommunikation Energiezähler unterbrochen"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb ohne Energiezähler"
   },
   {
    "code": "F.519",
    "titel": "Kommunikationsfehler BACnet",
    "ursache": [
     "Interner Fehler am Gateway (BACnet/IP)"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kommunikation mit Gebäudeleittechnik-System"
   },
   {
    "code": "F.520",
    "titel": "Kommunikationsfehler Modbus",
    "ursache": [
     "Kommunikationsfehler zwischen Kältekreisregler VCMU und Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.544",
    "titel": "Unterbrechung Vorlauftemperatursensor HK 2",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Heiz-/Kühlkreis 2 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.545",
    "titel": "Kurzschluss Vorlauftemperatursensor HK 2",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Heiz-/Kühlkreis 2 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.546",
    "titel": "Unterbrechung Vorlauftemperatursensor HK 3",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor HK 3"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.547",
    "titel": "Kurzschluss Vorlauftemperatursensor HK 3",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Heiz-/Kühlkreis 3 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.548",
    "titel": "Unterbrechung Vorlauftemperatursensor HK 4",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Heiz-/Kühlkreis 4 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.549",
    "titel": "Kurzschluss Vorlauftemperatursensor HK 4",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Heiz-/Kühlkreis 4 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.578",
    "titel": "Unterbrechung Raumtemperatursensor Funk-Fernbedienung",
    "ursache": [
     "Unterbrechung des Raumtemperatursensors der Funk-Fernbedienung für Heiz-/Kühlkreis 2"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb ohne Raumtemperatur-Einfluss"
   },
   {
    "code": "F.616",
    "titel": "Inkompatible Softwareversion im Steuergeräteverbund erkannt",
    "ursache": [
     "Softwareversionen der Elektronikmodule HPMU und VCMU sind nicht kompatibel."
    ],
    "hinweis": "Verhalten der Anlage: Außeneinheit wird nicht angefordert."
   },
   {
    "code": "F.685",
    "titel": "Kommunikationsfehler Elektronikmodul HPMU",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul HPMU"
    ],
    "hinweis": "Verhalten der Anlage: Funktion der angeschlossenen Komponenten im Notbetrieb; Frostschutzfunktion aktiv"
   },
   {
    "code": "F.686",
    "titel": "Kommunikationsfehler Kältekreisregler",
    "ursache": [
     "Kommunikationsfehler Kältekreisregler VCMU"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.687",
    "titel": "Kommunikationsfehler EHCU",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul EHCU"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet.; Keine Funktion der angeschlossenen Komponenten"
   },
   {
    "code": "F.744",
    "titel": "Bedienteil ist nicht kompatibel",
    "ursache": [
     "Bedienteil ist nicht kompatibel"
    ],
    "hinweis": "Verhalten der Anlage: Keine oder eingeschränkte Funktion der Bedieneinheit HMI"
   },
   {
    "code": "F.745",
    "titel": "Inkompatible Systemkonfiguration",
    "ursache": [
     "Nicht kompatible Systemkonfiguration"
    ],
    "hinweis": "Verhalten der Anlage: Keine Funktion der Wärmepumpe"
   },
   {
    "code": "F.747",
    "titel": "Interner Fehler der Bedieneinheit",
    "ursache": [
     "Interner Fehler der Bedieneinheit"
    ],
    "hinweis": "Verhalten der Anlage: Bedienung der Wärmepumpe über die Bedieneinheit HMI ist nicht möglich."
   },
   {
    "code": "F.748",
    "titel": "Fehler Touchbedienfeld des Bedienteils",
    "ursache": [
     "Fehler Touchbedienfeld des Bedienteils"
    ],
    "hinweis": "Verhalten der Anlage: Keine oder eingeschränkte Funktion der Bedieneinheit HMI"
   },
   {
    "code": "F.749",
    "titel": "Firmwarestände der Steuergeräte zueinander inkompatibel",
    "ursache": [
     "Softwareversionen der Elektronikmodule und des Kältekreisreglers sind nicht kompatibel."
    ],
    "hinweis": "Verhalten der Anlage: Keine Funktion der Wärmepumpe"
   },
   {
    "code": "F.764",
    "titel": "Weiterer CAN-BUS-Teilnehmer meldet eine Störung",
    "ursache": [
     "Weiterer CAN-BUS-Teilnehmer meldet eine Störung"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpenkaskade: Heiz-/Kühlleistung und/oder Warmwasserleistung beeinträchtigt; Systemverbund: Verhalten der Wärmepumpe im Systemverbund abhängig von weiteren anliegenden Meldungen"
   },
   {
    "code": "F.765",
    "titel": "Kommunikationsfehler zu weiterem CAN-BUS-Teilnehmer",
    "ursache": [
     "Kommunikationsfehler zu weiterem CAN-BUS-Teilnehmer"
    ],
    "hinweis": "Verhalten der Anlage: Heiz-/Kühlleistung und/oder Warmwasserleistung beeinträchtigt; Keine Wohnungslüftung; Keine Nutzung des Eigenstroms über Stromspeicher Folgende CAN-BUS-Anschlüsse prüfen:; Anschluss X8.1 bis X8.3 an Stecker 91 am Elektronikmodul HPMU; Wandhängende Inneneinheit: Anschluss an Geräteunterseite, 6-polige Anschlussbuchse links, Klemmen 1.CAN L bis 3.CAN H Bodenstehende Inneneinheit: Anschluss an Lüsterklemmen für BUS-Verbindungen, Klemmen 91.CAN L bis 91.CAN H; Anschluss an den weiteren CAN-BUS-Teilnehmern prüfen."
   },
   {
    "code": "F.770",
    "titel": "Unterbrechung Vorlauftemperatursensor Sekundärkreis",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Sekundärkreis nach Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.771",
    "titel": "Kurzschluss Vorlauftemperatursensor Sekundärkreis",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Sekundärkreis nach Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.772",
    "titel": "Unterbrechung Verdichterölsumpftemperatursensor",
    "ursache": [
     "Unterbrechung Ölsumpftemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis nur bei Außentemperaturen > 5 °C in Betrieb"
   },
   {
    "code": "F.773",
    "titel": "Kurzschluss Verdichterölsumpftemperatursensor",
    "ursache": [
     "Kurzschluss Ölsumpftemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis nur bei Außentemperaturen > 5 °C in Betrieb"
   },
   {
    "code": "F.788",
    "titel": "Unterbrechung 4/3-Wege-Ventil",
    "ursache": [
     "Störung Ansteuerung und/oder elektrische Versorgung 4/3-Wege-Ventil"
    ],
    "hinweis": "Verhalten der Anlage: Keine Raumbeheizung/-kühlung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.790",
    "titel": "Mechanischer Defekt 4/3-Wege-Ventil",
    "ursache": [
     "Mechanischer Defekt am 4/3-Wege-Ventil, z. B. Ventil- 2. Spannung U zwischen X1.2 und X1.4 am Elektronikfinger beschädigt oder Bruch im Führungsschaft"
    ],
    "hinweis": "Verhalten der Anlage: Keine Raumbeheizung/-kühlung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.791",
    "titel": "Ausfall Heizwasser-Durchlauferhitzer Phase 1",
    "ursache": [
     "Spannungsversorgung für Phase 1 des Heizwasser-Durchlauferhitzers nicht vorhanden"
    ],
    "hinweis": "Verhalten der Anlage: Phase 1 des Heizwasser-Durchlauferhitzers nicht verfügbar"
   },
   {
    "code": "F.792",
    "titel": "Ausfall Heizwasser-Durchlauferhitzer Phase 2",
    "ursache": [
     "Spannungsversorgung für Phase 2 des Heizwasser-Durchlauferhitzers nicht vorhanden"
    ],
    "hinweis": "Verhalten der Anlage: Phase 2 des Heizwasser-Durchlauferhitzers nicht verfügbar"
   },
   {
    "code": "F.793",
    "titel": "Ausfall Heizwasser-Durchlauferhitzer Phase 3",
    "ursache": [
     "Spannungsversorgung für Phase 3 des Heizwasser-Durchlauferhitzers nicht vorhanden"
    ],
    "hinweis": "Verhalten der Anlage: Phase 3 des Heizwasser-Durchlauferhitzers nicht verfügbar"
   },
   {
    "code": "F.797",
    "titel": "Mechanischer Defekt Umwälzpumpe Heizkreis 1",
    "ursache": [
     "Mechanischer Defekt an Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1, z. B. Laufrad blockiert"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1 ist aus.; Keine Raumbeheizung Heiz-/Kühlkreis 1; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.798",
    "titel": "Mechanischer Defekt Umwälzpumpe Heizkreis 2",
    "ursache": [
     "Mechanischer Defekt Umwälzpumpe Heizkreis 2"
    ],
    "hinweis": "Verhalten der Anlage: Heizkreispumpe Heiz-/Kühlkreis 2 ist aus. Keine Raumbeheizung Heiz-/Kühlkreis 2"
   },
   {
    "code": "F.799",
    "titel": "Elektrischer Fehler Umwälzpumpe Heizkreis 1",
    "ursache": [
     "Elektrischer Defekt an Sekundärpumpe/Heizkreis- pumpe Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1 ist aus. Statusanzeige an Umwälzpumpe, LED leuchtet rot.; Keine Raumbeheizung Heiz-/Kühlkreis 1; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.800",
    "titel": "Elektrischer Fehler Umwälzpumpe Heizkreis 2",
    "ursache": [
     "Elektrischer Defekt an Heizkreispumpe Heiz-/Kühlkreis 2"
    ],
    "hinweis": "Verhalten der Anlage: Heizkreispumpe Heiz-/Kühlkreis 2 ist aus. Statusanzeige an Umwälzpumpe, LED leuchtet rot. Keine Raumbeheizung Heiz-/Kühlkreis 2"
   },
   {
    "code": "F.801",
    "titel": "Fehlfunktion Ventil Kältekreisumkehr",
    "ursache": [
     "Fehlfunktion Ventil Kältekreisumkehr"
    ],
    "hinweis": "Verhalten der Anlage: Störung Außeneinheit, keine Kältekreisumkehr"
   },
   {
    "code": "F.808",
    "titel": "Fehler unterer Ventilator",
    "ursache": [
     "Unterer Ventilator läuft nicht, Außeneinheit ggf. an ungünstigem Ort aufgestellt."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.812",
    "titel": "Fehler oberer Ventilator",
    "ursache": [
     "Oberer Ventilator läuft nicht."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.819",
    "titel": "Unterbrechung Expansionsventil 1",
    "ursache": [
     "Unterbrechung elektronisches Expansionsventil 1"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.820",
    "titel": "Unterbrechung Expansionsventil 2",
    "ursache": [
     "Unterbrechung elektronisches Expansionsventil 2"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.823",
    "titel": "Kurzschluss Expansionsventil 1",
    "ursache": [
     "Kurzschluss elektronisches Expansionsventil 1"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.824",
    "titel": "Kurzschluss Expansionsventil 2",
    "ursache": [
     "Kurzschluss elektronisches Expansionsventil 2"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.830",
    "titel": "Fehler Stromsensor Inverter",
    "ursache": [
     "Fehler Stromsensor Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.831",
    "titel": "Fehler Stromsensor Leistungsfaktor-Korrekturfilter (PFC) Inverter",
    "ursache": [
     "Störung Stromsensor Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.832",
    "titel": "Invertertemperatursensor (IPM) defekt",
    "ursache": [
     "Invertertemperatursensor (IPM) defekt"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.833",
    "titel": "Fehler Temperatursensor Leistungsfaktor-Korrekturfilter (PFC) Inverter",
    "ursache": [
     "Fehler Temperatursensor Leistungsfaktor-Korrekturfilter (PFC) Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.834",
    "titel": "Inverter netzseitiger Phasenfehler",
    "ursache": [
     "Spannungsversorgung am Inverter fehlerhaft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.835",
    "titel": "Inverter Parametrierung fehlerhaft",
    "ursache": [
     "Falscher Verdichter eingebaut"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.836",
    "titel": "Laststrom Inverter zu hoch (Überstrom)",
    "ursache": [
     "Laststrom Inverter zu hoch (Überstrom):",
     "Kurzschluss zwischen den Phasen",
     "Blockierter Rotor des Verdichters"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.837",
    "titel": "Inverter elektrischer Phasenanschluss an Verdichter fehlerhaft",
    "ursache": [
     "Spannungsversorgung am Inverter fehlerhaft, 1 oder mehrere Phasen der Netzanschlussleitung nicht angeschlossen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.838",
    "titel": "Inverter Ansteuerung fehlerhaft",
    "ursache": [
     "Ansteuerung Inverter fehlerhaft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.839",
    "titel": "Verdichter blockiert",
    "ursache": [
     "Verdichter läuft nicht an."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.840",
    "titel": "Inverter Phasenströme an Verdichter unsymmetrisch",
    "ursache": [
     "Schwankende Leistungsaufnahme Verdichter, Differenz der min und max Phasenströme > 4 A Ggf. Verdichtergeräusche"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich, Verdichter nicht verfügbar"
   },
   {
    "code": "F.841",
    "titel": "Verdichterdrehmoment zu hoch",
    "ursache": [
     "Anzugsdrehmoment Verdichter zu hoch",
     "Zu hohe Leistungsaufnahme Verdichter"
    ],
    "hinweis": "Verhalten der Anlage: Verdichter läuft ungleichmäßig."
   },
   {
    "code": "F.842",
    "titel": "Kurzschluss Inverter internes Leistungsmodul",
    "ursache": [
     "Kurzschluss Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich, Verdichter nicht verfügbar"
   },
   {
    "code": "F.843",
    "titel": "Inverter Überstromabschaltung Leistungsfaktor-Korrekturfilter (PFC)",
    "ursache": [
     "Spannung am Inverter zu hoch"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.844",
    "titel": "Inverter Fehler interne Referenzspannung",
    "ursache": [
     "Interner Fehler Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Anforderung der Wärmepumpe nicht möglich; Verdichter aus"
   },
   {
    "code": "F.845",
    "titel": "Inverter Parametrierung fehlerhaft",
    "ursache": [
     "Falscher Inverter eingebaut oder Inverter falsch konfiguriert"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.846",
    "titel": "Inverter Verdichterdrehfeld gegenläufig",
    "ursache": [
     "Inverter Verdichterdrehfeld gegenläufig"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.847",
    "titel": "Stromsensor Inverter erkennt gleichbleibenden Verdichterstrom",
    "ursache": [
     "Stromsensor Inverter erkennt gleichbleibenden Verdichterstrom."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden. Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.864",
    "titel": "Abtauen nicht erfolgreich beendet",
    "ursache": [
     "Abtauvorgang 9-mal abgebrochen"
    ],
    "hinweis": "Verhalten der Anlage: Kein Abtauen; Verdichter kann nicht eingeschaltet werden."
   },
   {
    "code": "F.865",
    "titel": "Kältekreis Hochdruckabschaltung",
    "ursache": [
     "Hochdruckstörung:",
     "Luft im Sekundärkreis",
     "Sekundärkreis oder integrierter Heiz-/Kühlkreis"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.866",
    "titel": "Kältekreis Niederdruckabschaltung",
    "ursache": [
     "Niederdruckstörung:",
     "Kältemittel fehlt.",
     "Verdampfer verschmutzt",
     "Ventilator blockiert oder defekt"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.875",
    "titel": "Kommunikationsfehler zu verbundenem Hauptgerät",
    "ursache": [
     "Kommunikationsfehler zur (Führungs-)Wärmepumpe (Hauptgerät)"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.876",
    "titel": "Unterbrechung Kombisensor Volumenstrom/Temperatur",
    "ursache": [
     "Unterbrechung Volumenstromsensor"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe aus"
   },
   {
    "code": "F.881",
    "titel": "Sicherheitsabschaltung Kältekreis",
    "ursache": [
     "Typen bis ...A13: Sicherheitsabschaltung Kältekreis"
    ],
    "hinweis": "Verhalten der Anlage: Typen bis ...A13: Kältekreis geht nicht in Betrieb.; Typen ...A16 bis ...A19: Kältekreis verriegelt, entriegeln nicht möglich."
   },
   {
    "code": "F.909",
    "titel": "Keine Informationen zum Viessmann Energiemanagement (HEMS)",
    "ursache": [
     "Fehlende Konfiguration für Energiezähler bei Inbetriebnahme"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.910",
    "titel": "Mehrere Hauptgeräte erkannt",
    "ursache": [
     "Zusätzlich zur (Führungs-)Wärmepumpe (Hauptgerät) wurde ein weiteres Viessmann Gerät als Hauptgerät konfiguriert."
    ],
    "hinweis": "Verhalten der Anlage: Mehrere Hauptgeräte im CAN-BUS-System erkannt"
   },
   {
    "code": "F.912",
    "titel": "Inverter Innenraumtemperatursensor fehlerhaft",
    "ursache": [
     "Störung Innenraumtemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.923",
    "titel": "Daten Energiezähler 1 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.924",
    "titel": "Daten Energiezähler 2 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.925",
    "titel": "Daten Energiezähler 3 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.926",
    "titel": "Daten Energiezähler 4 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.927",
    "titel": "Daten Energiezähler 5 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.928",
    "titel": "Daten Energiezähler 6 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.929",
    "titel": "Daten Energiezähler 7 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 7 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.930",
    "titel": "Daten Energiezähler 8 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 8 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.931",
    "titel": "Daten Energiezähler 9 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 9 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.932",
    "titel": "Daten Energiezähler 10 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 10 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.933",
    "titel": "Daten Energiezähler 11 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 11 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.934",
    "titel": "Daten Energiezähler 12 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 12 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.935",
    "titel": "Daten Energiezähler 13 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 13 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.936",
    "titel": "Daten Energiezähler 14 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 14 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.937",
    "titel": "Daten Energiezähler 15 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 15 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.938",
    "titel": "Daten Wechselrichter 1 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 1 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.939",
    "titel": "Daten Wechselrichter 2 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 2 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.940",
    "titel": "Daten Wechselrichter 3 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 3 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.941",
    "titel": "Daten Wechselrichter 4 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 4 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.942",
    "titel": "Daten Wechselrichter 5 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 5 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.943",
    "titel": "Daten Wechselrichter 6 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 6 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.944",
    "titel": "Daten Verbraucher 1 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.945",
    "titel": "Daten Verbraucher 2 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.946",
    "titel": "Daten Verbraucher 3 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.947",
    "titel": "Daten Verbraucher 4 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.948",
    "titel": "Daten Verbraucher 5 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.949",
    "titel": "Daten Verbraucher 6 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.950",
    "titel": "Daten Verbraucher 7 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 7 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.951",
    "titel": "Daten Verbraucher 8 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 8 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.952",
    "titel": "Daten Verbraucher 9 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 9 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.953",
    "titel": "Daten Verbraucher 10 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 10 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.954",
    "titel": "Daten Verbraucher 11 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 11 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.955",
    "titel": "Daten Verbraucher 12 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 12 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.956",
    "titel": "Daten Verbraucher 13 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 13 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.957",
    "titel": "Daten Verbraucher 14 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 14 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.958",
    "titel": "Daten Verbraucher 15 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 15 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.959",
    "titel": "Daten Erzeuger 1 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.960",
    "titel": "Daten Erzeuger 2 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.961",
    "titel": "Daten Erzeuger 3 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.962",
    "titel": "Daten Erzeuger 4 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.963",
    "titel": "Daten Erzeuger 5 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.964",
    "titel": "Daten Erzeuger 6 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar Mögliche Erzeuger:; Photovoltaikanlage mit CAN-BUS-Verbindung zum Energiezähler; Photovoltaikanlage mit CAN-BUS-Verbindung zu Vitocharge VX3; Photovoltaikanlage mit Verbindung über Solar-Log Base Vi Gateway"
   },
   {
    "code": "F.965",
    "titel": "Daten Batteriemodul 1 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.966",
    "titel": "Daten Batteriemodul 2 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.967",
    "titel": "Daten Batteriemodul 3 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.968",
    "titel": "Daten Batteriemodul 4 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.969",
    "titel": "Daten Batteriemodul 5 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.970",
    "titel": "Daten Batteriemodul 6 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.983",
    "titel": "Inverter EEPROM fehlerhaft",
    "ursache": [
     "Interne Störung Inverter, Fehler EEPROM"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.984",
    "titel": "Mehrfacher elektrischer Fehler Ansteuerung elektronisches Expansionsventil 1",
    "ursache": [
     "Störung Ansteuerung elektronisches Expansionsventil 1:",
     "Stator des Expansionsventils 1 defekt",
     "Expansionsventil 1 in Stellung „Offen“ blockiert",
     "Expansionsventil 1 verstopft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.985",
    "titel": "Mehrfacher elektrischer Fehler Ansteuerung elektronisches Expansionsventil 2",
    "ursache": [
     "Störung Ansteuerung elektronisches Expansionsventil 2:",
     "Stator des Expansionsventils 2 defekt",
     "Expansionsventil 2 in Stellung „Offen“ blockiert",
     "Expansionsventil 2 verstopft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.990",
    "titel": "Kurzschluss Temperatursensor hydraulische Weiche",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor hydraulische Weiche"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärkreis im ungeregelten Betrieb"
   },
   {
    "code": "F.991",
    "titel": "Unterbrechung Temperatursensor hydraulische Weiche",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor hydraulische Weiche"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärkreis im ungeregelten Betrieb"
   },
   {
    "code": "F.992",
    "titel": "Kurzschluss Temperatursensor Heiz-/Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor Heiz-/Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung/Kühlung des externen Heiz-/Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.993",
    "titel": "Unterbrechung Temperatursensor Heiz-/Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor Heiz-/Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung/Kühlung des externen Heiz-/Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.994",
    "titel": "Kurzschluss Temperatursensor Heizwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor Heizwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung des externen Heizwasser-Pufferspeichers"
   },
   {
    "code": "F.995",
    "titel": "Unterbrechung Temperatursensor Heizwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor Heizwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung des externen Heizwasser-Pufferspeichers"
   },
   {
    "code": "F.996",
    "titel": "Kurzschluss Temperatursensor Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kühlung des externen Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.997",
    "titel": "Unterbrechung Temperatursensor Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kühlung des externen Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.998",
    "titel": "Kommunikationsfehler Kältekreisregler zu EHCU/Volumenstromsignal",
    "ursache": [
     "Signalstörung Volumenstromsensor",
     "Keine Kommunikation zwischen Elektronikmo-"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.1006",
    "titel": "Startzähler Wärmepumpe überschritten",
    "ursache": [
     "Max. Anzahl für folgende Ereignisse überschritten:",
     "Heizbetrieb:"
    ],
    "hinweis": "Verhalten der Anlage: Anlage verriegelt"
   },
   {
    "code": "F.1007",
    "titel": "Wärmepumpe verriegelt",
    "ursache": [
     "Wärmepumpe verriegelt"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis verriegelt ! Austretendes Kältemittel führt zu Umweltschäden. Kältekreis nicht mehrmals in kurzen Abständen entriegeln."
   },
   {
    "code": "F.1008",
    "titel": "Anzahl unterstützter Geräte an Hauptsteuergerät überschritten",
    "ursache": [
     "Anzahl unterstützter Geräte an Hauptsteuergerät überschritten"
    ],
    "hinweis": "Verhalten der Anlage: Der zuletzt angeschlossene weitere CAN-BUS-Teilnehmer wird nicht erkannt von der (Führungs-)Wärmepumpe (Hauptgerät)."
   },
   {
    "code": "F.1009",
    "titel": "Fehler elektrische Verdichterheizung Wärmepumpe",
    "ursache": [
     "Störung Ölsumpfheizung"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1010",
    "titel": "Störung Wasserdrucksensor",
    "ursache": [
     "Störung Wasserdrucksensor (Heizwasser)"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1011",
    "titel": "Störung Hochdrucksensor Kältekreis",
    "ursache": [
     "Störung Hochdrucksensor",
     "Weitere Meldungen: A.82, A.93"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1012",
    "titel": "Störung Niederdrucksensor Kältekreis",
    "ursache": [
     "Störung Niederdrucksensor",
     "Weitere Meldungen: A.82, A.94"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1034",
    "titel": "Kommunikationsstörung externer CAN-BUS",
    "ursache": [
     "Kurzschluss externer CAN-BUS",
     "Anschlüsse 91.CAN L/91.CAN H vertauscht"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Regelbetrieb"
   },
   {
    "code": "F.1035",
    "titel": "Kommunikationsstörung interner CAN-BUS",
    "ursache": [
     "Kurzschluss interner CAN-BUS",
     "Anschlüsse 72.CAN L/72.CAN H vertauscht"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Regelbetrieb"
   },
   {
    "code": "F.1045",
    "titel": "Fehler externer Wärme-/Kälteerzeuger 1",
    "ursache": [
     "Störung externer Wärmeerzeuger"
    ],
    "hinweis": "Verhalten der Anlage: Externer Wärmeerzeuger nicht betriebsbereit"
   },
   {
    "code": "F.1049",
    "titel": "Fehlfunktion externes 3/2-Wege-Mischventil Bivalenzbetrieb",
    "ursache": [
     "Fehlfunktion externes 3/2-Wege-Mischventil Bivalenzbetrieb"
    ],
    "hinweis": "Verhalten der Anlage: Externer Wärmeerzeuger nicht betriebsbereit Weitere Meldung: A.109, falls innerhalb von 60 min der Vorlauftemperatur-Sollwert nicht erreicht wird."
   },
   {
    "code": "F.1050",
    "titel": "Kurzschluss Temperatursensor externer Wärme-/Kälteerzeuger 1",
    "ursache": [
     "Kurzschluss Kesseltemperatursensor externer Wärmeerzeuger"
    ],
    "hinweis": "Verhalten der Anlage: Ungeregelter Betrieb des externen Wärmeerzeugers"
   },
   {
    "code": "F.1051",
    "titel": "Unterbrechung Temperatursensor externer Wärme-/Kälteerzeuger 1",
    "ursache": [
     "Unterbrechung Kesseltemperatursensor externer Wärmeerzeuger"
    ],
    "hinweis": "Verhalten der Anlage: Ungeregelter Betrieb des externen Wärmeerzeugers"
   },
   {
    "code": "F.1054",
    "titel": "Maximaltemperatur externer Wärme-/Kälteerzeuger 1 überschritten",
    "ursache": [
     "Max. Kesselwassertemperatur des externen Wärmeerzeugers überschritten"
    ],
    "hinweis": "Verhalten der Anlage: Externer Wärmeerzeuger nicht betriebsbereit Weitere Meldung: A.110"
   },
   {
    "code": "F.1056",
    "titel": "Defektes Relais Inverter Zwischenkreis",
    "ursache": [
     "Relais Inverter defekt"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe aus"
   },
   {
    "code": "F.1057",
    "titel": "Störung Hochdrucksensor Kältekreis",
    "ursache": [
     "Störung Hochdrucksensor"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe aus"
   },
   {
    "code": "F.1074",
    "titel": "Druckdifferenz zu gering für Kältekreisumkehr",
    "ursache": [
     "Unzulässige Druckschwankungen im Kältekreis Weitere Meldung: I.129, 3-mal"
    ]
   },
   {
    "code": "F.1076",
    "titel": "Verdichterstartzähler mit zu niedriger Öltemperatur überschritten",
    "ursache": [
     "Thermische Überlastung des Verdichters:",
     "Druck im Kältekreis zu gering",
     "Viskosität des Verdichteröls zu gering"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis verriegelt"
   },
   {
    "code": "F.1077",
    "titel": "Wiederholte Verdichter Mindestlaufzeit Verletzung",
    "ursache": [
     "Mindestlaufzeit des Verdichters wurde nicht erreicht."
    ],
    "hinweis": "Verhalten der Anlage: Wiederholter Abbruch des Verdichterstarts Kältekreis verriegelt"
   },
   {
    "code": "F.1078",
    "titel": "Wiederholt zu geringer Volumenstrom bei Verdichteranlauf",
    "ursache": [
     "Sekundärseitiger Mindestvolumenstrom in der Außeneinheit nicht erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis verriegelt"
   },
   {
    "code": "F.1080",
    "titel": "Verdampfertemperatur zu niedrig",
    "ursache": [
     "Verdampfertemperatur zu niedrig"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1105",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 1 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 1 nicht verfügbar"
   },
   {
    "code": "F.1106",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 2 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 2 nicht verfügbar"
   },
   {
    "code": "F.1107",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 3 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 3 nicht verfügbar"
   },
   {
    "code": "F.1108",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 4 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 4 nicht verfügbar"
   },
   {
    "code": "F.1129",
    "titel": "Störung am Wechselrichter",
    "ursache": [
     "Störung am Wechselrichter eines anderen Herstellers"
    ],
    "hinweis": "Verhalten der Anlage: Inverter schützt angeschlossene Komponenten durch Regelung der Stromzufuhr (abgesicherter Betrieb)."
   },
   {
    "code": "F.1130",
    "titel": "Keine Verbindung zum Datenlogger",
    "ursache": [
     "Keine Verbindung des Viessmann Energiemanagements (HEMS) zum Datenlogger (anderer Hersteller, z. B. Solar-Log)"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkte Funktion des Viessmann Energiemanagements (HEMS); Inverter schützt angeschlossene Komponenten durch Regelung der Stromzufuhr (abgesicherter Betrieb)."
   },
   {
    "code": "F.1131",
    "titel": "Netzwerkstörung (LAN)",
    "ursache": [
     "Netzwerkstörung (LAN) Keine Verbindung des Viessmann Energiemanagements (HEMS) zum externen Photovoltaik-Gateway, z. B. Solar-Log Base Vi Gateway"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkte Funktion des Viessmann Energiemanagements (HEMS); Inverter schützt angeschlossene Komponenten durch Regelung der Stromzufuhr (abgesicherter Betrieb)."
   },
   {
    "code": "F.1132",
    "titel": "Spitzenleistung des Wechselrichters zu gering",
    "ursache": [
     "Spitzenleistung des Wechselrichters zu gering"
    ],
    "hinweis": "Verhalten der Anlage: Die Optimierungsfunktionen des Viessmann Energiemanagements (HEMS) sind deaktiviert, aber für Vitocharge VX3 konfiguriert."
   },
   {
    "code": "F.1140",
    "titel": "Führungs-Wärmepumpe aus",
    "ursache": [
     "Keine Netzspannung",
     "Führungs-Wärmepumpe (Hauptgerät) ist ausge-"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.1172",
    "titel": "Inverter unsymmetrische Verdichterströme detektiert",
    "ursache": [
     "Phasen des Verdichters ungleichmäßig belastet"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1173",
    "titel": "Maximale Anzahl der Inverter Sicherheitsabschaltungen Interlock Eingang 1 erreicht",
    "ursache": [
     "Max. zulässige Anzahl der Abschaltvorgänge durch Hochdruckwächter PSH erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter aus"
   },
   {
    "code": "F.1174",
    "titel": "Erzwungene Sicherheitsabschaltung Verdichter - Interlock Eingang 2 aktiv",
    "ursache": [
     "Max. zulässige Anzahl der Abschaltvorgänge durch Sicherheitsschaltkreis des Inverters erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1175",
    "titel": "Maximale Anzahl der Inverter Sicherheitsabschaltungen Interlock Eingang 2 erreicht",
    "ursache": [
     "Max. zulässige Anzahl der Abschaltvorgänge durch Schutztemperaturbegrenzer erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1179",
    "titel": "Interne Sicherheitsabschaltung Inverter durch netzseitigen Phasenfehler",
    "ursache": [
     "Ausfall einer Phase für Spannung im Zwischenkreis Inverter, starker Anstieg dieser Spannung"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1180",
    "titel": "Inverter sicherheitsrelevanter interner Erdungsfehler",
    "ursache": [
     "Erdungsfehler",
     "Messfehler im Schaltkreis Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1181",
    "titel": "Sicherheitsabschaltung Verdichter durch überlagerten Gleichstrom",
    "ursache": [
     "Max. Strommittelwert länger als 10 s um 10 % des Nennstroms überschritten"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1182",
    "titel": "Sicherheitsabschaltung thermischer Überlastschutz Verdichter",
    "ursache": [
     "Überhitzung Verdichter, obwohl Verdichtermotor nicht blockiert"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar; Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1184",
    "titel": "Fehler Netzspannungsmessung Inverter",
    "ursache": [
     "Messfehler Wechselspannung im Schaltkreis Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1186",
    "titel": "Offsetfehler Stromsensor Inverter",
    "ursache": [
     "Interner Inverterfehler"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1187",
    "titel": "Fehler Stromsensor Inverter außerhalb des gültigen Bereichs",
    "ursache": [
     "Stromwert des Inverters liegt außerhalb des zulässigen Messbereichs."
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1191",
    "titel": "Fehler Sensor Interlock Eingang 1",
    "ursache": [
     "Interner Fehler im Sicherheitsschaltkreis Inverter",
     "Fehlerhafter Anschluss am Eingang für den Sicher-"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1192",
    "titel": "Fehler Sensor Interlock Eingang 2",
    "ursache": [
     "Interner Fehler im Sicherheitsschaltkreis Inverter",
     "Fehlerhafter Anschluss am Eingang für den Sicher-"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter ausgeschaltet"
   },
   {
    "code": "F.1194",
    "titel": "Inverter Überstrom internes Leistungsmodul",
    "ursache": [
     "Max. zulässiger Laststrom Inverter wurde überschritten."
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1195",
    "titel": "Fehler Überlast Inverter",
    "ursache": [
     "Erhöhte Stromaufnahme des Inverters über die max. zulässige Dauer"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1196",
    "titel": "Fehler Analog/Digital-Umsetzer Inverter",
    "ursache": [
     "Fehler im Mikrocontroller des Inverters"
    ],
    "hinweis": "Verhalten der Anlage: Inverter schützt Verdichter durch Regelung der Stromzufuhr (abgesicherter Betrieb).; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1216",
    "titel": "Kommunikationsverlust zur Führungs-Wärmepumpe",
    "ursache": [
     "Keine Netzspannung",
     "Führungs-Wärmepumpe ist ausgeschaltet.",
     "Führungs-Wärmepumpe wurde nicht korrekt in"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.1217",
    "titel": "Kommunikationsverlust zur Folge-Wärmepumpe",
    "ursache": [
     "Keine Netzspannung",
     "Folge-Wärmepumpe ist ausgeschaltet.",
     "Folge-Wärmepumpe wurde nicht korrekt in Betrieb"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.1254",
    "titel": "Sicherheitsabschaltung thermischer Überlastschutz Verdichter bei mehrfachem Anlau-",
    "ursache": [
     "Thermische Überlastung Verdichter nach mehrfachem Anlaufen"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter ausgeschaltet"
   },
   {
    "code": "F.1259",
    "titel": "Modbus Kommunikationsstörung Kältekreisregler (VCMU) zu Inverter",
    "ursache": [
     "Keine Kommunikation zwischen Inverter und Wärmepumpenregelung"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   }
  ]
 },
 "viessmann-vitocal-250-a-251-a08": {
  "quelle": {
   "titel": "Viessmann Serviceanleitung für die Fachkraft: Viessmann One Base, Systemkonfiguration und Diagnose für Wärmepumpen (6200041 DE 7/2024), Kapitel Störungsmeldungen",
   "url": "https://community.viessmann.de/viessmann/attachments/viessmann/customers-heatpump-hybrid/146266/1/6200041VSA00006_1.pdf"
  },
  "stand": "7/2024",
  "hinweis": "Gilt für Wärmepumpen mit Viessmann One Base (u. a. Vitocal 250-A). Welche Meldungen auftreten, hängt von der Anlage ab. Ausführliche Maßnahmen je Code stehen in der Serviceanleitung. Die Serviceanleitung Viessmann One Base gilt für alle Baugrößen der Vitocal 250-A.",
  "codes": [
   {
    "code": "F.1",
    "titel": "Unterbrechung Vorlauftemperatursensor",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Sekundärkreis/Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.2",
    "titel": "Kurzschluss Vorlauftemperatursensor",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Sekundärkreis/ Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.3",
    "titel": "Unterbrechung Rücklauftemperatursensor",
    "ursache": [
     "Unterbrechung Rücklauftemperatursensor Sekundärkreis"
    ],
    "hinweis": "Verhalten der Anlage: Kein Abtauen; Keine Raumkühlung"
   },
   {
    "code": "F.4",
    "titel": "Kurzschluss Rücklauftemperatursensor",
    "ursache": [
     "Kurzschluss Rücklauftemperatursensor Sekundärkreis"
    ],
    "hinweis": "Verhalten der Anlage: Kein Abtauen; Keine Raumkühlung"
   },
   {
    "code": "F.7",
    "titel": "Unterbrechung Speichertemperatursensor",
    "ursache": [
     "Unterbrechung Speichertemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Nur Raumbeheizung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.8",
    "titel": "Kurzschluss Speichertemperatursensor",
    "ursache": [
     "Kurzschluss Speichertemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Nur Raumbeheizung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.13",
    "titel": "Unterbrechung Außentemperatursensor",
    "ursache": [
     "Unterbrechung Außentemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Zur Berechnung des Vorlauftemperatur-Sollwerts wird ein Außentemperaturwert von 0 °C verwendet."
   },
   {
    "code": "F.14",
    "titel": "Kurzschluss Außentemperatursensor",
    "ursache": [
     "Kurzschluss Außentemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Zur Berechnung des Vorlauftemperatur-Sollwerts wird ein Außentemperaturwert von 0 °C verwendet."
   },
   {
    "code": "F.33",
    "titel": "Unterbrechung Primäreintrittstemperatursensor Wärmepumpe",
    "ursache": [
     "Unterbrechung Lufteintrittstemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.34",
    "titel": "Kurzschluss Primäreintrittstemperatursensor Wärmepumpe",
    "ursache": [
     "Kurzschluss Lufteintrittstemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.74",
    "titel": "Hydraulischer Anlagendruck zu niedrig",
    "ursache": [
     "Hydraulischer Anlagendruck zu niedrig"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.75",
    "titel": "Kein Volumenstrom im Hydraulikkreis",
    "ursache": [
     "Kein Volumenstrom im Sekundärkreis",
     "Volumenstromsensor defekt",
     "Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet."
   },
   {
    "code": "F.78",
    "titel": "Keine Kommunikation mit Bedienteil",
    "ursache": [
     "Keine Kommunikation mit Bedienteil"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe im Regelbetrieb; Keine Kommunikation zwischen Bedieneinheit HMI und Elektronikmodul HPMU"
   },
   {
    "code": "F.87",
    "titel": "Überdruck Anlage",
    "ursache": [
     "Hydraulischer Anlagendruck zu hoch"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe auf Störung"
   },
   {
    "code": "F.91",
    "titel": "Kommunikationsfehler DIO",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul DIO"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe im Regelbetrieb; Elektronikmodul DIO im Notbetrieb"
   },
   {
    "code": "F.92",
    "titel": "Kommunikationsfehler ADIO",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul ADIO"
    ],
    "hinweis": "Verhalten der Anlage: Diagnose; Wärmepumpe im Regelbetrieb; Elektronikmodul ADIO im Notbetrieb"
   },
   {
    "code": "F.100",
    "titel": "Spannungsfehler PlusBus",
    "ursache": [
     "Spannungsfehler PlusBus: < 10 V"
    ],
    "hinweis": "Verhalten der Anlage: Am PlusBus angeschlossene Elektronikmodule im Notbetrieb; Keine Kommunikation über PlusBus möglich"
   },
   {
    "code": "F.101",
    "titel": "Kurzschluss PlusBus",
    "ursache": [
     "Kurzschluss PlusBus"
    ],
    "hinweis": "Verhalten der Anlage: Am PlusBus angeschlossene Elektronikmodule im Notbetrieb; Keine Kommunikation über PlusBus möglich; Ggf. liegen weitere Störungsmeldungen vor: F.91, F."
   },
   {
    "code": "F.111",
    "titel": "Unterbrechung Flüssiggastemperatursensor Heizen",
    "ursache": [
     "Unterbrechung Flüssiggastemperatursensor Heizen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.112",
    "titel": "Kurzschluss Flüssiggastemperatursensor Heizen",
    "ursache": [
     "Kurzschluss Flüssiggastemperatursensor Heizen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.117",
    "titel": "Unterbrechung Sauggastemperatursensor Verdampfer",
    "ursache": [
     "Unterbrechung Sauggastemperatursensor Verdampfer"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.118",
    "titel": "Kurzschluss Sauggastemperatursensor Verdampfer",
    "ursache": [
     "Kurzschluss Sauggastemperatursensor Verdampfer"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.121",
    "titel": "Fehler Kommunikation Wechselrichter",
    "ursache": [
     "Keine Kommunikation zwischen Inverter und Wärmepumpenregelung"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.123",
    "titel": "Unterbrechung Flüssiggastemperatursensor Verflüssiger",
    "ursache": [
     "Unterbrechung Flüssiggastemperatursensor Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.124",
    "titel": "Kurzschluss Flüssiggastemperatursensor Verflüssiger",
    "ursache": [
     "Kurzschluss Flüssiggastemperatursensor Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.134",
    "titel": "Kommunikationsfehler Inverter",
    "ursache": [
     "Kommunikationsfehler Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Diagnose Regelbetrieb"
   },
   {
    "code": "F.147",
    "titel": "Unterbrechung Sauggastemperatursensor Verdichter",
    "ursache": [
     "Unterbrechung Sauggastemperatursensor Verdichter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.148",
    "titel": "Kurzschluss Sauggastemperatursensor Verdichter",
    "ursache": [
     "Kurzschluss Sauggastemperatursensor Verdichter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.149",
    "titel": "Unterbrechung Flüssiggastemperatursensor Kühlen",
    "ursache": [
     "Unterbrechung Flüssiggastemperatursensor Kühlen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis im Regelbetrieb mit Ersatzwerten"
   },
   {
    "code": "F.150",
    "titel": "Kurzschluss Flüssiggastemperatursensor Kühlen",
    "ursache": [
     "Kurzschluss Flüssiggastemperatursensor Kühlen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis im Notbetrieb mit Ersatzwerten"
   },
   {
    "code": "F.151",
    "titel": "Unterbrechung Heißgastemperatursensor",
    "ursache": [
     "Unterbrechung Heißgastemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.152",
    "titel": "Kurzschluss Heißgastemperatursensor",
    "ursache": [
     "Kurzschluss Heißgastemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.155",
    "titel": "Fehler Elektronisches Expansionsventil 1",
    "ursache": [
     "Vorübergehende Abweichung der Stellung des elektronischen Expansionsventils 1"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb"
   },
   {
    "code": "F.156",
    "titel": "Fehler Elektronisches Expansionsventil 2",
    "ursache": [
     "Vorübergehende Abweichung der Stellung des elektronischen Expansionsventils 2"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb"
   },
   {
    "code": "F.160",
    "titel": "Kommunikationsstörung CAN-BUS",
    "ursache": [
     "Kommunikationsstörung CAN-BUS"
    ],
    "hinweis": "Verhalten der Anlage: Anzeige an Bedieneinheit HMI: „Verbindungsfehler“. Keine Kommunikation zwischen Bedieneinheit HMI und Elektronikmodul HPMU."
   },
   {
    "code": "F.425",
    "titel": "Zeitsynchronisierung fehlgeschlagen",
    "ursache": [
     "Zeitsynchronisierung nicht möglich, da Batteriespannung im Elektronikmodul HPMU zu niedrig"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe im Regelbetrieb; Keine Berechnung der Energiebilanz"
   },
   {
    "code": "F.430",
    "titel": "Kommunikationsfehler Gateway",
    "ursache": [
     "Kommunikationsfehler Gateway (WAGO KNX/TP)"
    ],
    "hinweis": "Verhalten der Anlage: Betrieb mit internen Sollwertvorgaben der Wärmepumpenregelung"
   },
   {
    "code": "F.431",
    "titel": "Kommunikationsfehler KNX",
    "ursache": [
     "Interner Fehler am Gateway (WAGO KNX/TP)"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kommunikation mit Gebäudeleittechnik-System"
   },
   {
    "code": "F.454",
    "titel": "Falsche Softwareversion",
    "ursache": [
     "Falsche Softwareversion für die Elektronikmodule und/oder den Kältekreisregler"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis wird verriegelt."
   },
   {
    "code": "F.472",
    "titel": "Kommunikation Energiezähler unterbrochen",
    "ursache": [
     "Kommunikation Energiezähler unterbrochen"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb ohne Energiezähler"
   },
   {
    "code": "F.519",
    "titel": "Kommunikationsfehler BACnet",
    "ursache": [
     "Interner Fehler am Gateway (BACnet/IP)"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kommunikation mit Gebäudeleittechnik-System"
   },
   {
    "code": "F.520",
    "titel": "Kommunikationsfehler Modbus",
    "ursache": [
     "Kommunikationsfehler zwischen Kältekreisregler VCMU und Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.544",
    "titel": "Unterbrechung Vorlauftemperatursensor HK 2",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Heiz-/Kühlkreis 2 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.545",
    "titel": "Kurzschluss Vorlauftemperatursensor HK 2",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Heiz-/Kühlkreis 2 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.546",
    "titel": "Unterbrechung Vorlauftemperatursensor HK 3",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor HK 3"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.547",
    "titel": "Kurzschluss Vorlauftemperatursensor HK 3",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Heiz-/Kühlkreis 3 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.548",
    "titel": "Unterbrechung Vorlauftemperatursensor HK 4",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Heiz-/Kühlkreis 4 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.549",
    "titel": "Kurzschluss Vorlauftemperatursensor HK 4",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Heiz-/Kühlkreis 4 mit Mischer"
    ],
    "hinweis": "Verhalten der Anlage: Mischer fährt zu. Heizkreispumpe ist in Betrieb."
   },
   {
    "code": "F.578",
    "titel": "Unterbrechung Raumtemperatursensor Funk-Fernbedienung",
    "ursache": [
     "Unterbrechung des Raumtemperatursensors der Funk-Fernbedienung für Heiz-/Kühlkreis 2"
    ],
    "hinweis": "Verhalten der Anlage: Regelbetrieb ohne Raumtemperatur-Einfluss"
   },
   {
    "code": "F.616",
    "titel": "Inkompatible Softwareversion im Steuergeräteverbund erkannt",
    "ursache": [
     "Softwareversionen der Elektronikmodule HPMU und VCMU sind nicht kompatibel."
    ],
    "hinweis": "Verhalten der Anlage: Außeneinheit wird nicht angefordert."
   },
   {
    "code": "F.685",
    "titel": "Kommunikationsfehler Elektronikmodul HPMU",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul HPMU"
    ],
    "hinweis": "Verhalten der Anlage: Funktion der angeschlossenen Komponenten im Notbetrieb; Frostschutzfunktion aktiv"
   },
   {
    "code": "F.686",
    "titel": "Kommunikationsfehler Kältekreisregler",
    "ursache": [
     "Kommunikationsfehler Kältekreisregler VCMU"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.687",
    "titel": "Kommunikationsfehler EHCU",
    "ursache": [
     "Kommunikationsfehler Elektronikmodul EHCU"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe wird ausgeschaltet.; Keine Funktion der angeschlossenen Komponenten"
   },
   {
    "code": "F.744",
    "titel": "Bedienteil ist nicht kompatibel",
    "ursache": [
     "Bedienteil ist nicht kompatibel"
    ],
    "hinweis": "Verhalten der Anlage: Keine oder eingeschränkte Funktion der Bedieneinheit HMI"
   },
   {
    "code": "F.745",
    "titel": "Inkompatible Systemkonfiguration",
    "ursache": [
     "Nicht kompatible Systemkonfiguration"
    ],
    "hinweis": "Verhalten der Anlage: Keine Funktion der Wärmepumpe"
   },
   {
    "code": "F.747",
    "titel": "Interner Fehler der Bedieneinheit",
    "ursache": [
     "Interner Fehler der Bedieneinheit"
    ],
    "hinweis": "Verhalten der Anlage: Bedienung der Wärmepumpe über die Bedieneinheit HMI ist nicht möglich."
   },
   {
    "code": "F.748",
    "titel": "Fehler Touchbedienfeld des Bedienteils",
    "ursache": [
     "Fehler Touchbedienfeld des Bedienteils"
    ],
    "hinweis": "Verhalten der Anlage: Keine oder eingeschränkte Funktion der Bedieneinheit HMI"
   },
   {
    "code": "F.749",
    "titel": "Firmwarestände der Steuergeräte zueinander inkompatibel",
    "ursache": [
     "Softwareversionen der Elektronikmodule und des Kältekreisreglers sind nicht kompatibel."
    ],
    "hinweis": "Verhalten der Anlage: Keine Funktion der Wärmepumpe"
   },
   {
    "code": "F.764",
    "titel": "Weiterer CAN-BUS-Teilnehmer meldet eine Störung",
    "ursache": [
     "Weiterer CAN-BUS-Teilnehmer meldet eine Störung"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpenkaskade: Heiz-/Kühlleistung und/oder Warmwasserleistung beeinträchtigt; Systemverbund: Verhalten der Wärmepumpe im Systemverbund abhängig von weiteren anliegenden Meldungen"
   },
   {
    "code": "F.765",
    "titel": "Kommunikationsfehler zu weiterem CAN-BUS-Teilnehmer",
    "ursache": [
     "Kommunikationsfehler zu weiterem CAN-BUS-Teilnehmer"
    ],
    "hinweis": "Verhalten der Anlage: Heiz-/Kühlleistung und/oder Warmwasserleistung beeinträchtigt; Keine Wohnungslüftung; Keine Nutzung des Eigenstroms über Stromspeicher Folgende CAN-BUS-Anschlüsse prüfen:; Anschluss X8.1 bis X8.3 an Stecker 91 am Elektronikmodul HPMU; Wandhängende Inneneinheit: Anschluss an Geräteunterseite, 6-polige Anschlussbuchse links, Klemmen 1.CAN L bis 3.CAN H Bodenstehende Inneneinheit: Anschluss an Lüsterklemmen für BUS-Verbindungen, Klemmen 91.CAN L bis 91.CAN H; Anschluss an den weiteren CAN-BUS-Teilnehmern prüfen."
   },
   {
    "code": "F.770",
    "titel": "Unterbrechung Vorlauftemperatursensor Sekundärkreis",
    "ursache": [
     "Unterbrechung Vorlauftemperatursensor Sekundärkreis nach Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.771",
    "titel": "Kurzschluss Vorlauftemperatursensor Sekundärkreis",
    "ursache": [
     "Kurzschluss Vorlauftemperatursensor Sekundärkreis nach Verflüssiger"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.772",
    "titel": "Unterbrechung Verdichterölsumpftemperatursensor",
    "ursache": [
     "Unterbrechung Ölsumpftemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis nur bei Außentemperaturen > 5 °C in Betrieb"
   },
   {
    "code": "F.773",
    "titel": "Kurzschluss Verdichterölsumpftemperatursensor",
    "ursache": [
     "Kurzschluss Ölsumpftemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis nur bei Außentemperaturen > 5 °C in Betrieb"
   },
   {
    "code": "F.788",
    "titel": "Unterbrechung 4/3-Wege-Ventil",
    "ursache": [
     "Störung Ansteuerung und/oder elektrische Versorgung 4/3-Wege-Ventil"
    ],
    "hinweis": "Verhalten der Anlage: Keine Raumbeheizung/-kühlung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.790",
    "titel": "Mechanischer Defekt 4/3-Wege-Ventil",
    "ursache": [
     "Mechanischer Defekt am 4/3-Wege-Ventil, z. B. Ventil- 2. Spannung U zwischen X1.2 und X1.4 am Elektronikfinger beschädigt oder Bruch im Führungsschaft"
    ],
    "hinweis": "Verhalten der Anlage: Keine Raumbeheizung/-kühlung; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.791",
    "titel": "Ausfall Heizwasser-Durchlauferhitzer Phase 1",
    "ursache": [
     "Spannungsversorgung für Phase 1 des Heizwasser-Durchlauferhitzers nicht vorhanden"
    ],
    "hinweis": "Verhalten der Anlage: Phase 1 des Heizwasser-Durchlauferhitzers nicht verfügbar"
   },
   {
    "code": "F.792",
    "titel": "Ausfall Heizwasser-Durchlauferhitzer Phase 2",
    "ursache": [
     "Spannungsversorgung für Phase 2 des Heizwasser-Durchlauferhitzers nicht vorhanden"
    ],
    "hinweis": "Verhalten der Anlage: Phase 2 des Heizwasser-Durchlauferhitzers nicht verfügbar"
   },
   {
    "code": "F.793",
    "titel": "Ausfall Heizwasser-Durchlauferhitzer Phase 3",
    "ursache": [
     "Spannungsversorgung für Phase 3 des Heizwasser-Durchlauferhitzers nicht vorhanden"
    ],
    "hinweis": "Verhalten der Anlage: Phase 3 des Heizwasser-Durchlauferhitzers nicht verfügbar"
   },
   {
    "code": "F.797",
    "titel": "Mechanischer Defekt Umwälzpumpe Heizkreis 1",
    "ursache": [
     "Mechanischer Defekt an Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1, z. B. Laufrad blockiert"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1 ist aus.; Keine Raumbeheizung Heiz-/Kühlkreis 1; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.798",
    "titel": "Mechanischer Defekt Umwälzpumpe Heizkreis 2",
    "ursache": [
     "Mechanischer Defekt Umwälzpumpe Heizkreis 2"
    ],
    "hinweis": "Verhalten der Anlage: Heizkreispumpe Heiz-/Kühlkreis 2 ist aus. Keine Raumbeheizung Heiz-/Kühlkreis 2"
   },
   {
    "code": "F.799",
    "titel": "Elektrischer Fehler Umwälzpumpe Heizkreis 1",
    "ursache": [
     "Elektrischer Defekt an Sekundärpumpe/Heizkreis- pumpe Heiz-/Kühlkreis 1"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärpumpe/Heizkreispumpe Heiz-/Kühlkreis 1 ist aus. Statusanzeige an Umwälzpumpe, LED leuchtet rot.; Keine Raumbeheizung Heiz-/Kühlkreis 1; Keine Trinkwassererwärmung"
   },
   {
    "code": "F.800",
    "titel": "Elektrischer Fehler Umwälzpumpe Heizkreis 2",
    "ursache": [
     "Elektrischer Defekt an Heizkreispumpe Heiz-/Kühlkreis 2"
    ],
    "hinweis": "Verhalten der Anlage: Heizkreispumpe Heiz-/Kühlkreis 2 ist aus. Statusanzeige an Umwälzpumpe, LED leuchtet rot. Keine Raumbeheizung Heiz-/Kühlkreis 2"
   },
   {
    "code": "F.801",
    "titel": "Fehlfunktion Ventil Kältekreisumkehr",
    "ursache": [
     "Fehlfunktion Ventil Kältekreisumkehr"
    ],
    "hinweis": "Verhalten der Anlage: Störung Außeneinheit, keine Kältekreisumkehr"
   },
   {
    "code": "F.808",
    "titel": "Fehler unterer Ventilator",
    "ursache": [
     "Unterer Ventilator läuft nicht, Außeneinheit ggf. an ungünstigem Ort aufgestellt."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.812",
    "titel": "Fehler oberer Ventilator",
    "ursache": [
     "Oberer Ventilator läuft nicht."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.819",
    "titel": "Unterbrechung Expansionsventil 1",
    "ursache": [
     "Unterbrechung elektronisches Expansionsventil 1"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.820",
    "titel": "Unterbrechung Expansionsventil 2",
    "ursache": [
     "Unterbrechung elektronisches Expansionsventil 2"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.823",
    "titel": "Kurzschluss Expansionsventil 1",
    "ursache": [
     "Kurzschluss elektronisches Expansionsventil 1"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.824",
    "titel": "Kurzschluss Expansionsventil 2",
    "ursache": [
     "Kurzschluss elektronisches Expansionsventil 2"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.830",
    "titel": "Fehler Stromsensor Inverter",
    "ursache": [
     "Fehler Stromsensor Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.831",
    "titel": "Fehler Stromsensor Leistungsfaktor-Korrekturfilter (PFC) Inverter",
    "ursache": [
     "Störung Stromsensor Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.832",
    "titel": "Invertertemperatursensor (IPM) defekt",
    "ursache": [
     "Invertertemperatursensor (IPM) defekt"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.833",
    "titel": "Fehler Temperatursensor Leistungsfaktor-Korrekturfilter (PFC) Inverter",
    "ursache": [
     "Fehler Temperatursensor Leistungsfaktor-Korrekturfilter (PFC) Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.834",
    "titel": "Inverter netzseitiger Phasenfehler",
    "ursache": [
     "Spannungsversorgung am Inverter fehlerhaft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.835",
    "titel": "Inverter Parametrierung fehlerhaft",
    "ursache": [
     "Falscher Verdichter eingebaut"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.836",
    "titel": "Laststrom Inverter zu hoch (Überstrom)",
    "ursache": [
     "Laststrom Inverter zu hoch (Überstrom):",
     "Kurzschluss zwischen den Phasen",
     "Blockierter Rotor des Verdichters"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.837",
    "titel": "Inverter elektrischer Phasenanschluss an Verdichter fehlerhaft",
    "ursache": [
     "Spannungsversorgung am Inverter fehlerhaft, 1 oder mehrere Phasen der Netzanschlussleitung nicht angeschlossen"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.838",
    "titel": "Inverter Ansteuerung fehlerhaft",
    "ursache": [
     "Ansteuerung Inverter fehlerhaft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.839",
    "titel": "Verdichter blockiert",
    "ursache": [
     "Verdichter läuft nicht an."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.840",
    "titel": "Inverter Phasenströme an Verdichter unsymmetrisch",
    "ursache": [
     "Schwankende Leistungsaufnahme Verdichter, Differenz der min und max Phasenströme > 4 A Ggf. Verdichtergeräusche"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich, Verdichter nicht verfügbar"
   },
   {
    "code": "F.841",
    "titel": "Verdichterdrehmoment zu hoch",
    "ursache": [
     "Anzugsdrehmoment Verdichter zu hoch",
     "Zu hohe Leistungsaufnahme Verdichter"
    ],
    "hinweis": "Verhalten der Anlage: Verdichter läuft ungleichmäßig."
   },
   {
    "code": "F.842",
    "titel": "Kurzschluss Inverter internes Leistungsmodul",
    "ursache": [
     "Kurzschluss Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich, Verdichter nicht verfügbar"
   },
   {
    "code": "F.843",
    "titel": "Inverter Überstromabschaltung Leistungsfaktor-Korrekturfilter (PFC)",
    "ursache": [
     "Spannung am Inverter zu hoch"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.844",
    "titel": "Inverter Fehler interne Referenzspannung",
    "ursache": [
     "Interner Fehler Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Anforderung der Wärmepumpe nicht möglich; Verdichter aus"
   },
   {
    "code": "F.845",
    "titel": "Inverter Parametrierung fehlerhaft",
    "ursache": [
     "Falscher Inverter eingebaut oder Inverter falsch konfiguriert"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.846",
    "titel": "Inverter Verdichterdrehfeld gegenläufig",
    "ursache": [
     "Inverter Verdichterdrehfeld gegenläufig"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.847",
    "titel": "Stromsensor Inverter erkennt gleichbleibenden Verdichterstrom",
    "ursache": [
     "Stromsensor Inverter erkennt gleichbleibenden Verdichterstrom."
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden. Kältekreis aus: Inverter und Verdichter können nicht eingeschaltet werden."
   },
   {
    "code": "F.864",
    "titel": "Abtauen nicht erfolgreich beendet",
    "ursache": [
     "Abtauvorgang 9-mal abgebrochen"
    ],
    "hinweis": "Verhalten der Anlage: Kein Abtauen; Verdichter kann nicht eingeschaltet werden."
   },
   {
    "code": "F.865",
    "titel": "Kältekreis Hochdruckabschaltung",
    "ursache": [
     "Hochdruckstörung:",
     "Luft im Sekundärkreis",
     "Sekundärkreis oder integrierter Heiz-/Kühlkreis"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.866",
    "titel": "Kältekreis Niederdruckabschaltung",
    "ursache": [
     "Niederdruckstörung:",
     "Kältemittel fehlt.",
     "Verdampfer verschmutzt",
     "Ventilator blockiert oder defekt"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.875",
    "titel": "Kommunikationsfehler zu verbundenem Hauptgerät",
    "ursache": [
     "Kommunikationsfehler zur (Führungs-)Wärmepumpe (Hauptgerät)"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.876",
    "titel": "Unterbrechung Kombisensor Volumenstrom/Temperatur",
    "ursache": [
     "Unterbrechung Volumenstromsensor"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe aus"
   },
   {
    "code": "F.881",
    "titel": "Sicherheitsabschaltung Kältekreis",
    "ursache": [
     "Typen bis ...A13: Sicherheitsabschaltung Kältekreis"
    ],
    "hinweis": "Verhalten der Anlage: Typen bis ...A13: Kältekreis geht nicht in Betrieb.; Typen ...A16 bis ...A19: Kältekreis verriegelt, entriegeln nicht möglich."
   },
   {
    "code": "F.909",
    "titel": "Keine Informationen zum Viessmann Energiemanagement (HEMS)",
    "ursache": [
     "Fehlende Konfiguration für Energiezähler bei Inbetriebnahme"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.910",
    "titel": "Mehrere Hauptgeräte erkannt",
    "ursache": [
     "Zusätzlich zur (Führungs-)Wärmepumpe (Hauptgerät) wurde ein weiteres Viessmann Gerät als Hauptgerät konfiguriert."
    ],
    "hinweis": "Verhalten der Anlage: Mehrere Hauptgeräte im CAN-BUS-System erkannt"
   },
   {
    "code": "F.912",
    "titel": "Inverter Innenraumtemperatursensor fehlerhaft",
    "ursache": [
     "Störung Innenraumtemperatursensor"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.923",
    "titel": "Daten Energiezähler 1 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.924",
    "titel": "Daten Energiezähler 2 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.925",
    "titel": "Daten Energiezähler 3 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.926",
    "titel": "Daten Energiezähler 4 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.927",
    "titel": "Daten Energiezähler 5 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.928",
    "titel": "Daten Energiezähler 6 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.929",
    "titel": "Daten Energiezähler 7 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 7 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.930",
    "titel": "Daten Energiezähler 8 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 8 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.931",
    "titel": "Daten Energiezähler 9 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 9 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.932",
    "titel": "Daten Energiezähler 10 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 10 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.933",
    "titel": "Daten Energiezähler 11 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 11 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.934",
    "titel": "Daten Energiezähler 12 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 12 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.935",
    "titel": "Daten Energiezähler 13 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 13 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.936",
    "titel": "Daten Energiezähler 14 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 14 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.937",
    "titel": "Daten Energiezähler 15 nicht verfügbar",
    "ursache": [
     "Daten Energiezähler 15 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.938",
    "titel": "Daten Wechselrichter 1 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 1 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.939",
    "titel": "Daten Wechselrichter 2 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 2 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.940",
    "titel": "Daten Wechselrichter 3 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 3 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.941",
    "titel": "Daten Wechselrichter 4 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 4 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.942",
    "titel": "Daten Wechselrichter 5 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 5 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.943",
    "titel": "Daten Wechselrichter 6 nicht verfügbar",
    "ursache": [
     "Daten Wechselrichter 6 nicht verfügbar, z. B. Wechselrichter Vitocharge VX3"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.944",
    "titel": "Daten Verbraucher 1 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.945",
    "titel": "Daten Verbraucher 2 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.946",
    "titel": "Daten Verbraucher 3 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.947",
    "titel": "Daten Verbraucher 4 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.948",
    "titel": "Daten Verbraucher 5 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.949",
    "titel": "Daten Verbraucher 6 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.950",
    "titel": "Daten Verbraucher 7 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 7 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.951",
    "titel": "Daten Verbraucher 8 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 8 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.952",
    "titel": "Daten Verbraucher 9 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 9 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.953",
    "titel": "Daten Verbraucher 10 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 10 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.954",
    "titel": "Daten Verbraucher 11 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 11 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.955",
    "titel": "Daten Verbraucher 12 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 12 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.956",
    "titel": "Daten Verbraucher 13 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 13 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.957",
    "titel": "Daten Verbraucher 14 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 14 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.958",
    "titel": "Daten Verbraucher 15 nicht verfügbar",
    "ursache": [
     "Daten Verbraucher 15 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.959",
    "titel": "Daten Erzeuger 1 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.960",
    "titel": "Daten Erzeuger 2 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.961",
    "titel": "Daten Erzeuger 3 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.962",
    "titel": "Daten Erzeuger 4 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.963",
    "titel": "Daten Erzeuger 5 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.964",
    "titel": "Daten Erzeuger 6 nicht verfügbar",
    "ursache": [
     "Daten Erzeuger 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar Mögliche Erzeuger:; Photovoltaikanlage mit CAN-BUS-Verbindung zum Energiezähler; Photovoltaikanlage mit CAN-BUS-Verbindung zu Vitocharge VX3; Photovoltaikanlage mit Verbindung über Solar-Log Base Vi Gateway"
   },
   {
    "code": "F.965",
    "titel": "Daten Batteriemodul 1 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 1 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.966",
    "titel": "Daten Batteriemodul 2 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 2 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.967",
    "titel": "Daten Batteriemodul 3 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 3 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.968",
    "titel": "Daten Batteriemodul 4 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 4 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.969",
    "titel": "Daten Batteriemodul 5 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 5 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.970",
    "titel": "Daten Batteriemodul 6 nicht verfügbar",
    "ursache": [
     "Daten Batteriemodul 6 nicht verfügbar"
    ],
    "hinweis": "Verhalten der Anlage: Keine Informationen zum Viessmann Energiemanagement (HEMS) in ViCare und ViGuide verfügbar"
   },
   {
    "code": "F.983",
    "titel": "Inverter EEPROM fehlerhaft",
    "ursache": [
     "Interne Störung Inverter, Fehler EEPROM"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.984",
    "titel": "Mehrfacher elektrischer Fehler Ansteuerung elektronisches Expansionsventil 1",
    "ursache": [
     "Störung Ansteuerung elektronisches Expansionsventil 1:",
     "Stator des Expansionsventils 1 defekt",
     "Expansionsventil 1 in Stellung „Offen“ blockiert",
     "Expansionsventil 1 verstopft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.985",
    "titel": "Mehrfacher elektrischer Fehler Ansteuerung elektronisches Expansionsventil 2",
    "ursache": [
     "Störung Ansteuerung elektronisches Expansionsventil 2:",
     "Stator des Expansionsventils 2 defekt",
     "Expansionsventil 2 in Stellung „Offen“ blockiert",
     "Expansionsventil 2 verstopft"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.990",
    "titel": "Kurzschluss Temperatursensor hydraulische Weiche",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor hydraulische Weiche"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärkreis im ungeregelten Betrieb"
   },
   {
    "code": "F.991",
    "titel": "Unterbrechung Temperatursensor hydraulische Weiche",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor hydraulische Weiche"
    ],
    "hinweis": "Verhalten der Anlage: Sekundärkreis im ungeregelten Betrieb"
   },
   {
    "code": "F.992",
    "titel": "Kurzschluss Temperatursensor Heiz-/Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor Heiz-/Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung/Kühlung des externen Heiz-/Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.993",
    "titel": "Unterbrechung Temperatursensor Heiz-/Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor Heiz-/Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung/Kühlung des externen Heiz-/Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.994",
    "titel": "Kurzschluss Temperatursensor Heizwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor Heizwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung des externen Heizwasser-Pufferspeichers"
   },
   {
    "code": "F.995",
    "titel": "Unterbrechung Temperatursensor Heizwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor Heizwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Beheizung des externen Heizwasser-Pufferspeichers"
   },
   {
    "code": "F.996",
    "titel": "Kurzschluss Temperatursensor Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Kurzschluss Temperatursensor Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kühlung des externen Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.997",
    "titel": "Unterbrechung Temperatursensor Kühlwasser-Pufferspeicher",
    "ursache": [
     "Nur bei Wärmepumpen mit 1 integrierten Heiz-/Kühlkreis: Unterbrechung Temperatursensor Kühlwasser-Pufferspeicher"
    ],
    "hinweis": "Verhalten der Anlage: Keine Kühlung des externen Kühlwasser-Pufferspeichers"
   },
   {
    "code": "F.998",
    "titel": "Kommunikationsfehler Kältekreisregler zu EHCU/Volumenstromsignal",
    "ursache": [
     "Signalstörung Volumenstromsensor",
     "Keine Kommunikation zwischen Elektronikmo-"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis geht nicht in Betrieb."
   },
   {
    "code": "F.1006",
    "titel": "Startzähler Wärmepumpe überschritten",
    "ursache": [
     "Max. Anzahl für folgende Ereignisse überschritten:",
     "Heizbetrieb:"
    ],
    "hinweis": "Verhalten der Anlage: Anlage verriegelt"
   },
   {
    "code": "F.1007",
    "titel": "Wärmepumpe verriegelt",
    "ursache": [
     "Wärmepumpe verriegelt"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis verriegelt ! Austretendes Kältemittel führt zu Umweltschäden. Kältekreis nicht mehrmals in kurzen Abständen entriegeln."
   },
   {
    "code": "F.1008",
    "titel": "Anzahl unterstützter Geräte an Hauptsteuergerät überschritten",
    "ursache": [
     "Anzahl unterstützter Geräte an Hauptsteuergerät überschritten"
    ],
    "hinweis": "Verhalten der Anlage: Der zuletzt angeschlossene weitere CAN-BUS-Teilnehmer wird nicht erkannt von der (Führungs-)Wärmepumpe (Hauptgerät)."
   },
   {
    "code": "F.1009",
    "titel": "Fehler elektrische Verdichterheizung Wärmepumpe",
    "ursache": [
     "Störung Ölsumpfheizung"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1010",
    "titel": "Störung Wasserdrucksensor",
    "ursache": [
     "Störung Wasserdrucksensor (Heizwasser)"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1011",
    "titel": "Störung Hochdrucksensor Kältekreis",
    "ursache": [
     "Störung Hochdrucksensor",
     "Weitere Meldungen: A.82, A.93"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1012",
    "titel": "Störung Niederdrucksensor Kältekreis",
    "ursache": [
     "Störung Niederdrucksensor",
     "Weitere Meldungen: A.82, A.94"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1034",
    "titel": "Kommunikationsstörung externer CAN-BUS",
    "ursache": [
     "Kurzschluss externer CAN-BUS",
     "Anschlüsse 91.CAN L/91.CAN H vertauscht"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Regelbetrieb"
   },
   {
    "code": "F.1035",
    "titel": "Kommunikationsstörung interner CAN-BUS",
    "ursache": [
     "Kurzschluss interner CAN-BUS",
     "Anschlüsse 72.CAN L/72.CAN H vertauscht"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Regelbetrieb"
   },
   {
    "code": "F.1045",
    "titel": "Fehler externer Wärme-/Kälteerzeuger 1",
    "ursache": [
     "Störung externer Wärmeerzeuger"
    ],
    "hinweis": "Verhalten der Anlage: Externer Wärmeerzeuger nicht betriebsbereit"
   },
   {
    "code": "F.1049",
    "titel": "Fehlfunktion externes 3/2-Wege-Mischventil Bivalenzbetrieb",
    "ursache": [
     "Fehlfunktion externes 3/2-Wege-Mischventil Bivalenzbetrieb"
    ],
    "hinweis": "Verhalten der Anlage: Externer Wärmeerzeuger nicht betriebsbereit Weitere Meldung: A.109, falls innerhalb von 60 min der Vorlauftemperatur-Sollwert nicht erreicht wird."
   },
   {
    "code": "F.1050",
    "titel": "Kurzschluss Temperatursensor externer Wärme-/Kälteerzeuger 1",
    "ursache": [
     "Kurzschluss Kesseltemperatursensor externer Wärmeerzeuger"
    ],
    "hinweis": "Verhalten der Anlage: Ungeregelter Betrieb des externen Wärmeerzeugers"
   },
   {
    "code": "F.1051",
    "titel": "Unterbrechung Temperatursensor externer Wärme-/Kälteerzeuger 1",
    "ursache": [
     "Unterbrechung Kesseltemperatursensor externer Wärmeerzeuger"
    ],
    "hinweis": "Verhalten der Anlage: Ungeregelter Betrieb des externen Wärmeerzeugers"
   },
   {
    "code": "F.1054",
    "titel": "Maximaltemperatur externer Wärme-/Kälteerzeuger 1 überschritten",
    "ursache": [
     "Max. Kesselwassertemperatur des externen Wärmeerzeugers überschritten"
    ],
    "hinweis": "Verhalten der Anlage: Externer Wärmeerzeuger nicht betriebsbereit Weitere Meldung: A.110"
   },
   {
    "code": "F.1056",
    "titel": "Defektes Relais Inverter Zwischenkreis",
    "ursache": [
     "Relais Inverter defekt"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe aus"
   },
   {
    "code": "F.1057",
    "titel": "Störung Hochdrucksensor Kältekreis",
    "ursache": [
     "Störung Hochdrucksensor"
    ],
    "hinweis": "Verhalten der Anlage: Wärmepumpe aus"
   },
   {
    "code": "F.1074",
    "titel": "Druckdifferenz zu gering für Kältekreisumkehr",
    "ursache": [
     "Unzulässige Druckschwankungen im Kältekreis Weitere Meldung: I.129, 3-mal"
    ]
   },
   {
    "code": "F.1076",
    "titel": "Verdichterstartzähler mit zu niedriger Öltemperatur überschritten",
    "ursache": [
     "Thermische Überlastung des Verdichters:",
     "Druck im Kältekreis zu gering",
     "Viskosität des Verdichteröls zu gering"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis verriegelt"
   },
   {
    "code": "F.1077",
    "titel": "Wiederholte Verdichter Mindestlaufzeit Verletzung",
    "ursache": [
     "Mindestlaufzeit des Verdichters wurde nicht erreicht."
    ],
    "hinweis": "Verhalten der Anlage: Wiederholter Abbruch des Verdichterstarts Kältekreis verriegelt"
   },
   {
    "code": "F.1078",
    "titel": "Wiederholt zu geringer Volumenstrom bei Verdichteranlauf",
    "ursache": [
     "Sekundärseitiger Mindestvolumenstrom in der Außeneinheit nicht erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis verriegelt"
   },
   {
    "code": "F.1080",
    "titel": "Verdampfertemperatur zu niedrig",
    "ursache": [
     "Verdampfertemperatur zu niedrig"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   },
   {
    "code": "F.1105",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 1 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 1 nicht verfügbar"
   },
   {
    "code": "F.1106",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 2 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 2 nicht verfügbar"
   },
   {
    "code": "F.1107",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 3 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 3 nicht verfügbar"
   },
   {
    "code": "F.1108",
    "titel": "Funktion Kühlen auf Heiz-/Kühlkreis 4 wird durch Erweiterungsmodul nicht unterstützt",
    "ursache": [
     "Angeschlossene Erweiterung (Elektronikmodul) unterstützt keine Kühlfunktion."
    ],
    "hinweis": "Verhalten der Anlage: Raumkühlung über Heiz-/Kühlkreis 4 nicht verfügbar"
   },
   {
    "code": "F.1129",
    "titel": "Störung am Wechselrichter",
    "ursache": [
     "Störung am Wechselrichter eines anderen Herstellers"
    ],
    "hinweis": "Verhalten der Anlage: Inverter schützt angeschlossene Komponenten durch Regelung der Stromzufuhr (abgesicherter Betrieb)."
   },
   {
    "code": "F.1130",
    "titel": "Keine Verbindung zum Datenlogger",
    "ursache": [
     "Keine Verbindung des Viessmann Energiemanagements (HEMS) zum Datenlogger (anderer Hersteller, z. B. Solar-Log)"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkte Funktion des Viessmann Energiemanagements (HEMS); Inverter schützt angeschlossene Komponenten durch Regelung der Stromzufuhr (abgesicherter Betrieb)."
   },
   {
    "code": "F.1131",
    "titel": "Netzwerkstörung (LAN)",
    "ursache": [
     "Netzwerkstörung (LAN) Keine Verbindung des Viessmann Energiemanagements (HEMS) zum externen Photovoltaik-Gateway, z. B. Solar-Log Base Vi Gateway"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkte Funktion des Viessmann Energiemanagements (HEMS); Inverter schützt angeschlossene Komponenten durch Regelung der Stromzufuhr (abgesicherter Betrieb)."
   },
   {
    "code": "F.1132",
    "titel": "Spitzenleistung des Wechselrichters zu gering",
    "ursache": [
     "Spitzenleistung des Wechselrichters zu gering"
    ],
    "hinweis": "Verhalten der Anlage: Die Optimierungsfunktionen des Viessmann Energiemanagements (HEMS) sind deaktiviert, aber für Vitocharge VX3 konfiguriert."
   },
   {
    "code": "F.1140",
    "titel": "Führungs-Wärmepumpe aus",
    "ursache": [
     "Keine Netzspannung",
     "Führungs-Wärmepumpe (Hauptgerät) ist ausge-"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.1172",
    "titel": "Inverter unsymmetrische Verdichterströme detektiert",
    "ursache": [
     "Phasen des Verdichters ungleichmäßig belastet"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1173",
    "titel": "Maximale Anzahl der Inverter Sicherheitsabschaltungen Interlock Eingang 1 erreicht",
    "ursache": [
     "Max. zulässige Anzahl der Abschaltvorgänge durch Hochdruckwächter PSH erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter aus"
   },
   {
    "code": "F.1174",
    "titel": "Erzwungene Sicherheitsabschaltung Verdichter - Interlock Eingang 2 aktiv",
    "ursache": [
     "Max. zulässige Anzahl der Abschaltvorgänge durch Sicherheitsschaltkreis des Inverters erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1175",
    "titel": "Maximale Anzahl der Inverter Sicherheitsabschaltungen Interlock Eingang 2 erreicht",
    "ursache": [
     "Max. zulässige Anzahl der Abschaltvorgänge durch Schutztemperaturbegrenzer erreicht"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1179",
    "titel": "Interne Sicherheitsabschaltung Inverter durch netzseitigen Phasenfehler",
    "ursache": [
     "Ausfall einer Phase für Spannung im Zwischenkreis Inverter, starker Anstieg dieser Spannung"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1180",
    "titel": "Inverter sicherheitsrelevanter interner Erdungsfehler",
    "ursache": [
     "Erdungsfehler",
     "Messfehler im Schaltkreis Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1181",
    "titel": "Sicherheitsabschaltung Verdichter durch überlagerten Gleichstrom",
    "ursache": [
     "Max. Strommittelwert länger als 10 s um 10 % des Nennstroms überschritten"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1182",
    "titel": "Sicherheitsabschaltung thermischer Überlastschutz Verdichter",
    "ursache": [
     "Überhitzung Verdichter, obwohl Verdichtermotor nicht blockiert"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar; Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1184",
    "titel": "Fehler Netzspannungsmessung Inverter",
    "ursache": [
     "Messfehler Wechselspannung im Schaltkreis Inverter"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1186",
    "titel": "Offsetfehler Stromsensor Inverter",
    "ursache": [
     "Interner Inverterfehler"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1187",
    "titel": "Fehler Stromsensor Inverter außerhalb des gültigen Bereichs",
    "ursache": [
     "Stromwert des Inverters liegt außerhalb des zulässigen Messbereichs."
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1191",
    "titel": "Fehler Sensor Interlock Eingang 1",
    "ursache": [
     "Interner Fehler im Sicherheitsschaltkreis Inverter",
     "Fehlerhafter Anschluss am Eingang für den Sicher-"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1192",
    "titel": "Fehler Sensor Interlock Eingang 2",
    "ursache": [
     "Interner Fehler im Sicherheitsschaltkreis Inverter",
     "Fehlerhafter Anschluss am Eingang für den Sicher-"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter ausgeschaltet"
   },
   {
    "code": "F.1194",
    "titel": "Inverter Überstrom internes Leistungsmodul",
    "ursache": [
     "Max. zulässiger Laststrom Inverter wurde überschritten."
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1195",
    "titel": "Fehler Überlast Inverter",
    "ursache": [
     "Erhöhte Stromaufnahme des Inverters über die max. zulässige Dauer"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1196",
    "titel": "Fehler Analog/Digital-Umsetzer Inverter",
    "ursache": [
     "Fehler im Mikrocontroller des Inverters"
    ],
    "hinweis": "Verhalten der Anlage: Inverter schützt Verdichter durch Regelung der Stromzufuhr (abgesicherter Betrieb).; Verdichter nicht verfügbar"
   },
   {
    "code": "F.1216",
    "titel": "Kommunikationsverlust zur Führungs-Wärmepumpe",
    "ursache": [
     "Keine Netzspannung",
     "Führungs-Wärmepumpe ist ausgeschaltet.",
     "Führungs-Wärmepumpe wurde nicht korrekt in"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.1217",
    "titel": "Kommunikationsverlust zur Folge-Wärmepumpe",
    "ursache": [
     "Keine Netzspannung",
     "Folge-Wärmepumpe ist ausgeschaltet.",
     "Folge-Wärmepumpe wurde nicht korrekt in Betrieb"
    ],
    "hinweis": "Verhalten der Anlage: Eingeschränkter Betrieb der Wärmepumpenkaskade"
   },
   {
    "code": "F.1254",
    "titel": "Sicherheitsabschaltung thermischer Überlastschutz Verdichter bei mehrfachem Anlau-",
    "ursache": [
     "Thermische Überlastung Verdichter nach mehrfachem Anlaufen"
    ],
    "hinweis": "Verhalten der Anlage: Leistungsanforderung an Wärmepumpe nicht möglich; Verdichter ausgeschaltet"
   },
   {
    "code": "F.1259",
    "titel": "Modbus Kommunikationsstörung Kältekreisregler (VCMU) zu Inverter",
    "ursache": [
     "Keine Kommunikation zwischen Inverter und Wärmepumpenregelung"
    ],
    "hinweis": "Verhalten der Anlage: Kältekreis aus"
   }
  ]
 },
 "mitsubishi-ecodan-puz-wz60vaa": {
  "quelle": {
   "titel": "Mitsubishi Electric Service Manual OCH816 (PUZ-WZ50/60/80VAA), 9-2 Self-Diagnosis Action Table (englisch, übersetzt)",
   "url": "https://library.mitsubishielectric.co.uk/pdf/download_full/4948"
  },
  "stand": "06/2023",
  "hinweis": "Auszug Außeneinheit. Codes P, E und L der Inneneinheit/FTC stehen in deren Unterlagen. Das Service Manual OCH816 gilt laut Titel für PUZ-WZ50/60/80VAA.",
  "codes": [
   {
    "code": "F5",
    "titel": "Hochdruckschalter 63H offen",
    "ursache": [
     "Stromkreis des Hochdruckschalters 63H ist nach dem Einschalten 3 Minuten lang durchgehend offen",
     "Stecker 63H gelöst oder Kontaktfehler"
    ],
    "abhilfe": [
     "Stecker 63H auf der Platine der Außeneinheit prüfen"
    ]
   },
   {
    "code": "U2",
    "titel": "Heißgastemperatur zu hoch",
    "ursache": [
     "Heißgasfühler TH4 über 125 °C oder 5 Minuten lang durchgehend über 110 °C",
     "Verschmutzter Wärmetauscher der Außeneinheit"
    ]
   },
   {
    "code": "U5",
    "titel": "Überhitzung zu gering",
    "ursache": [
     "Heißgas-Überhitzung 3 Minuten lang ≤ −15 °C, obwohl das Expansionsventil minimal geöffnet ist (Prüfung ab 10 Minuten nach Verdichterstart)"
    ]
   },
   {
    "code": "U8",
    "titel": "Lüftermotor Außeneinheit",
    "ursache": [
     "Drehzahl des DC-Lüftermotors wird im Betrieb nicht erkannt oder ist unplausibel",
     "Fehlfunktion des DC-Lüftermotors"
    ],
    "abhilfe": [
     "DC-Lüftermotor prüfen, ggf. tauschen"
    ]
   },
   {
    "code": "Ud",
    "titel": "Überhitzungsschutz",
    "ursache": [
     "Flüssigkeitsfühler TH3 bzw. Kondensationstemperatur (T63HS) erreicht im Verdichterbetrieb 70 °C oder mehr"
    ]
   },
   {
    "code": "E1",
    "titel": "Fernbedienung: Speicherfehler",
    "ursache": [
     "Daten im nichtflüchtigen Speicher der Fernbedienungsplatine können nicht gelesen werden"
    ]
   },
   {
    "code": "E2",
    "titel": "Fernbedienung: Uhrfehler",
    "ursache": [
     "Uhrfunktion der Fernbedienungsplatine arbeitet nicht korrekt"
    ]
   },
   {
    "code": "E3",
    "titel": "Fernbedienung: Sendefehler",
    "ursache": [
     "Fernbedienung findet 6 Sekunden lang keine freie Übertragungsstrecke und kann nicht senden"
    ]
   },
   {
    "code": "E5",
    "titel": "Fernbedienung: Empfangsfehler",
    "ursache": [
     "Signal-Empfangsfehler der Fernbedienung"
    ]
   },
   {
    "code": "E8",
    "titel": "Kommunikation innen/außen (Empfang)",
    "ursache": [
     "Platine der Außeneinheit empfängt 3 Minuten lang keine gültigen Daten",
     "Kontaktfehler der Verbindungsleitung Innen-/Außeneinheit"
    ],
    "abhilfe": [
     "Verbindungsleitung Innen-/Außeneinheit auf Unterbrechung und lose Klemmen prüfen"
    ]
   },
   {
    "code": "E9",
    "titel": "Kommunikation innen/außen (Senden)",
    "ursache": [
     "Sendefehler der Außeneinheit",
     "Kontaktfehler der Verbindungsleitung Innen-/Außeneinheit"
    ],
    "abhilfe": [
     "Verbindungsleitung Innen-/Außeneinheit prüfen",
     "Spannung aus- und wieder einschalten"
    ]
   }
  ]
 },
 "bosch-condens-7000i-w-gc7000iw-14": {
  "quelle": {
   "titel": "Bosch Condens 7000iW Installations- und Wartungsanleitung für die Fachkraft (6720882447), Tab. 86 Betriebs- und Störungsanzeigen",
   "url": "https://assets.heizung-billiger.de/documents/bomaim_6720882447-000-00.pdf"
  },
  "stand": "2023/07",
  "hinweis": "Angezeigt werden Störungs-Code und Zusatz-Code. Reine Betriebsanzeigen (Klasse O) sind nicht aufgeführt. Die Anleitung 6720882447 gilt für GC7000iW 14, 24, 24 C und 28 C.",
  "codes": [
   {
    "code": "0Y 276",
    "titel": "Vorlauftemperatur über 95 °C",
    "ursache": [
     "Temperatur am Vorlauftemperaturfühler über 95 °C"
    ],
    "abhilfe": [
     "Betriebsdruck der Heizungsanlage prüfen",
     "Wartungshähne öffnen",
     "Heizungspumpe mit Servicefunktion t3 prüfen",
     "Anschlusskabel zur Heizungspumpe prüfen",
     "Heizungspumpe andrehen, ggf. tauschen",
     "Pumpenleistung bzw. Pumpenkennfeld korrekt einstellen und auf maximale Leistung anpassen"
    ],
    "hinweis": "Kann ohne echte Störung auftreten, wenn plötzlich alle Heizkörperventile geschlossen werden. Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "9U 233",
    "titel": "Kodierstecker nicht erkannt",
    "ursache": [
     "Kodierstecker wird nicht erkannt"
    ],
    "abhilfe": [
     "Kodierstecker richtig aufstecken, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "A1 281",
    "titel": "Pumpe erzeugt keinen Druck",
    "ursache": [
     "Die Heizungspumpe erzeugt keinen Druck"
    ],
    "abhilfe": [
     "Betriebsdruck der Heizungsanlage prüfen",
     "Wartungshähne öffnen",
     "Gerät mit Servicefunktion 2.2C entlüften",
     "Heizungspumpe andrehen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "A8 323",
    "titel": "BUS-Kommunikation unterbrochen",
    "ursache": [
     "BUS-Kommunikation unterbrochen"
    ],
    "abhilfe": [
     "Anschlusskabel der BUS-Teilnehmer prüfen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "C1 264",
    "titel": "Gebläse ausgefallen",
    "ursache": [
     "Gebläse ausgefallen"
    ],
    "abhilfe": [
     "Gebläsekabel mit Stecker prüfen, ggf. tauschen",
     "Gebläse auf Verschmutzung und Blockierung prüfen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "C4 273",
    "titel": "24-h-Sicherheitsabschaltung",
    "ursache": [
     "Brenner und Gebläse waren 24 Stunden ununterbrochen in Betrieb und werden zur Sicherheitskontrolle kurz abgeschaltet"
    ],
    "hinweis": "Keine Störung, keine Maßnahme nötig. Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "C6 215",
    "titel": "Gebläse zu schnell",
    "ursache": [
     "Gebläsedrehzahl zu hoch"
    ],
    "abhilfe": [
     "Abgasanlage prüfen, ggf. reinigen oder instandsetzen"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "C6 216",
    "titel": "Gebläse zu langsam",
    "ursache": [
     "Gebläsedrehzahl zu niedrig"
    ],
    "abhilfe": [
     "Gebläsekabel mit Stecker prüfen, ggf. tauschen",
     "Gebläse auf Verschmutzung und Blockierung prüfen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "C7 214",
    "titel": "Gebläse in Sicherheitszeit aus",
    "ursache": [
     "Das Gebläse wird während der Sicherheitszeit abgeschaltet"
    ],
    "abhilfe": [
     "Gebläsekabel mit Stecker prüfen, ggf. tauschen",
     "Gebläse auf Verschmutzung und Blockierung prüfen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "C7 217",
    "titel": "Gebläse läuft nicht",
    "ursache": [
     "Gebläse läuft nicht"
    ],
    "abhilfe": [
     "Gebläsekabel mit Stecker prüfen, ggf. tauschen",
     "Gebläse auf Verschmutzung und Blockierung prüfen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "D3 232",
    "titel": "Externer Schaltkontakt / Temperaturwächter",
    "ursache": [
     "Temperaturwächter TB 1 hat ausgelöst",
     "Temperaturwächter TB 1 defekt",
     "Brücke an den Anschlussklemmen für externen Temperaturwächter TB 1 fehlt",
     "Temperaturbegrenzer verriegelt",
     "Kondensatpumpe ausgefallen"
    ],
    "abhilfe": [
     "Einstellung des Temperaturwächters TB 1 und der Heizungsregelung prüfen",
     "Temperaturfühler und Anschlusskabel auf Unterbrechung oder Kurzschluss prüfen",
     "Brücke am Anschluss für externen Schaltkontakt einbauen",
     "Temperaturbegrenzer entriegeln",
     "Kondensatableitung prüfen, Kondensatpumpe tauschen"
    ],
    "hinweis": "Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "D4 341",
    "titel": "Temperaturanstieg zu schnell",
    "ursache": [
     "Gradientenbegrenzung: zu schneller Temperaturanstieg im Heizbetrieb"
    ],
    "abhilfe": [
     "Betriebsdruck der Heizungsanlage prüfen",
     "Wartungshähne öffnen",
     "Heizungspumpe mit Servicefunktion t3 prüfen",
     "Anschlusskabel zur Heizungspumpe prüfen",
     "Heizungspumpe andrehen, ggf. tauschen",
     "Pumpenleistung bzw. Pumpenkennfeld korrekt einstellen und auf maximale Leistung anpassen"
    ],
    "hinweis": "Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "D5 330",
    "titel": "Externer Vorlauffühler Kurzschluss",
    "ursache": [
     "Externer Vorlauftemperaturfühler (hydraulische Weiche) defekt: Kurzschluss"
    ],
    "abhilfe": [
     "Temperaturfühler und Anschlusskabel auf Kurzschluss prüfen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "D5 331",
    "titel": "Externer Vorlauffühler Unterbrechung",
    "ursache": [
     "Externer Vorlauftemperaturfühler (hydraulische Weiche) defekt: Unterbrechung"
    ],
    "abhilfe": [
     "Temperaturfühler und Anschlusskabel auf Unterbrechung prüfen, ggf. tauschen"
    ],
    "hinweis": "Störungsklasse B: blockierend, Gerät schaltet zeitlich begrenzt ab."
   },
   {
    "code": "E2 222",
    "titel": "Vorlauffühler Kurzschluss",
    "ursache": [
     "Vorlauftemperaturfühler defekt (Kurzschluss)"
    ],
    "abhilfe": [
     "Temperaturfühler und Anschlusskabel auf Kurzschluss prüfen, ggf. tauschen"
    ],
    "hinweis": "Auch als E2 350 (blockierend). Bleibt die blockierende Störung länger bestehen, wird sie verriegelnd."
   },
   {
    "code": "E2 223",
    "titel": "Vorlauffühler Unterbrechung",
    "ursache": [
     "Vorlauftemperaturfühler defekt (Unterbrechung)"
    ],
    "abhilfe": [
     "Temperaturfühler und Anschlusskabel auf Unterbrechung prüfen, ggf. tauschen"
    ],
    "hinweis": "Auch als E2 351 (blockierend). Bleibt die blockierende Störung länger bestehen, wird sie verriegelnd."
   },
   {
    "code": "E9 224",
    "titel": "Sicherheitstemperaturbegrenzer ausgelöst",
    "ursache": [
     "Wärmeblock-Temperaturbegrenzer hat ausgelöst",
     "Abgastemperaturbegrenzer hat ausgelöst",
     "Differenzdruckwächter hat ausgelöst"
    ],
    "abhilfe": [
     "Wärmeblock- und Abgastemperaturbegrenzer samt Kabel auf Unterbrechung prüfen",
     "Abgasanlage prüfen, ggf. reinigen",
     "Schlauch zwischen Abgasrohr und Differenzdruckwächter prüfen",
     "Betriebsdruck prüfen, mit Servicefunktion 2.2C entlüften",
     "Heizungspumpe prüfen (Servicefunktion t3)",
     "Wärmeblock wasserseitig prüfen"
    ],
    "hinweis": "Blockierend (B) oder verriegelnd (V)."
   },
   {
    "code": "EA 227",
    "titel": "Flamme wird nicht erkannt",
    "ursache": [
     "Flamme wird beim Zünden nicht erkannt"
    ],
    "abhilfe": [
     "Prüfen, ob Gashahn geöffnet ist",
     "Gas-Anschlussdruck prüfen",
     "Netzanschluss prüfen",
     "Elektroden mit Kabel prüfen, ggf. tauschen",
     "Abgasanlage prüfen, ggf. reinigen",
     "Gas-Luft-Verhältnis prüfen",
     "Bei Erdgas: externen Gas-Strömungswächter prüfen",
     "Abfluss des Kondensatsiphons reinigen",
     "Membran in der Mischeinrichtung des Gebläses prüfen",
     "Wärmeblock reinigen",
     "Gasarmatur prüfen, ggf. tauschen",
     "Bei raumluftabhängigem Betrieb Lüftungsöffnungen prüfen"
    ],
    "hinweis": "Nach dem 4. Zündversuch wird aus der blockierenden eine verriegelnde Störung."
   },
   {
    "code": "EA 229",
    "titel": "Ionisationssignal fehlt",
    "ursache": [
     "Kein Ionisationssignal während des Brennerbetriebs"
    ],
    "hinweis": "Der Brenner startet neu. Misslingt der Zündversuch, wird EA 227 angezeigt."
   },
   {
    "code": "EA 261",
    "titel": "Zeitfehler Sicherheitszeit",
    "ursache": [
     "Zeitfehler bei der ersten Sicherheitszeit"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "EH 258",
    "titel": "Systemfehler",
    "ursache": [
     "Systemfehler: Steuereinheit- oder Kodierstecker-Fehler"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "F0 238",
    "titel": "Gasarmatur / Steuergerät",
    "ursache": [
     "Anschlusskabel der Gasarmatur, Gasarmatur oder Steuergerät defekt"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "F7 228",
    "titel": "Fremdlicht/Flamme bei Brenner aus",
    "ursache": [
     "Obwohl der Brenner abgeschaltet ist, wird eine Flamme erkannt"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "FA 306",
    "titel": "Flamme nach Gasabschaltung",
    "ursache": [
     "Nach der Gasabschaltung wird eine Flamme erkannt"
    ],
    "hinweis": "Störungsklasse V: verriegelnd, Reset erforderlich."
   },
   {
    "code": "Fd 231",
    "titel": "Netzspannung unterbrochen",
    "ursache": [
     "Netzspannung wurde unterbrochen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "H11",
    "titel": "Warmwasserfühler defekt",
    "ursache": [
     "Warmwasser-Temperaturfühler defekt"
    ],
    "abhilfe": [
     "Kabel am Temperaturfühler abziehen",
     "Temperaturfühler prüfen, ggf. tauschen",
     "Anschlusskabel auf Unterbrechung oder Kurzschluss prüfen"
    ],
    "hinweis": "Nicht blockierend (R): Anlage bleibt in Betrieb."
   },
   {
    "code": "H12",
    "titel": "Speicherfühler defekt",
    "ursache": [
     "Speichertemperaturfühler defekt"
    ],
    "abhilfe": [
     "Kabel am Temperaturfühler abziehen",
     "Temperaturfühler prüfen, ggf. tauschen",
     "Anschlusskabel auf Unterbrechung oder Kurzschluss prüfen"
    ],
    "hinweis": "Nicht blockierend (R): Anlage bleibt in Betrieb."
   },
   {
    "code": "H13",
    "titel": "Inspektionsintervall erreicht",
    "ursache": [
     "Das eingestellte Inspektionsintervall ist erreicht"
    ],
    "abhilfe": [
     "Inspektion durchführen",
     "Nicht blockierende Störung zurücksetzen"
    ],
    "hinweis": "Nicht blockierend (R)."
   }
  ]
 },
 "bosch-olio-condens-7000-f-22": {
  "quelle": {
   "titel": "Bosch Olio Condens 7000F Installationsanleitung für den Fachmann (6720887163, 2024/11), Tab. 26 Sicherheitsabschaltungen",
   "url": "https://assets.heizung-billiger.de/documents/bomaim_6720887163-000-00.pdf"
  },
  "stand": "2024/11",
  "hinweis": "Angezeigt werden Service-Code und Fehlercode, z. B. 6U 597. Die Art steht jeweils unten: V = verriegelnd, B = blockierend, A = Anlagenstörung. Die Anleitung 6720887163 gilt für alle Kesselgrößen OC7000F 18 bis 49.",
  "codes": [
   {
    "code": "1C 526",
    "titel": "Fühlerdifferenz Abgastemperaturfühler",
    "ursache": [
     "Die 2 Fühlerelemente im Abgastemperaturfühler zeigen eine zu große Differenz"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1F 525",
    "titel": "Abgastemperatur über Maximalwert",
    "ursache": [
     "Die Abgastemperatur hat die Auslösetemperatur des Sicherheitstemperaturbegrenzers erreicht"
    ],
    "abhilfe": [
     "Heizkessel auf Verschmutzung prüfen, ggf. reinigen",
     "Position des Abgastemperaturfühlers prüfen, ggf. reinigen",
     "Steckverbindung prüfen, Kontaktprobleme beseitigen",
     "Fühlerwerte prüfen, ggf. Temperaturfühler austauschen",
     "Spannungswerte am Temperaturfühler prüfen, ggf. Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1H 530",
    "titel": "Abgastemperatur zu hoch",
    "ursache": [
     "Kessel und/oder Abgaswärmetauscher verschmutzt"
    ],
    "abhilfe": [
     "Heizkessel auf Verschmutzung prüfen, ggf. reinigen",
     "Position des Abgastemperaturfühlers prüfen, ggf. reinigen",
     "Steckverbindung prüfen, Kontaktprobleme beseitigen",
     "Fühlerwerte prüfen, ggf. Temperaturfühler austauschen",
     "Spannungswerte am Temperaturfühler prüfen, ggf. Feuerungsautomat austauschen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "1L 527",
    "titel": "Kurzschluss zwischen Abgasfühler 1 und 2",
    "ursache": [
     "Im Testmodus für den Fühler wurde ein Fehler festgestellt"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1L 529",
    "titel": "Kurzschluss Abgastemperaturfühler",
    "ursache": [
     "Am Abgastemperaturfühler wurde eine zu hohe Temperatur (≥ +150 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1P 528",
    "titel": "Unterbrechung Abgastemperaturfühler",
    "ursache": [
     "Am Abgastemperaturfühler wurde eine zu niedrige Temperatur (≤ −5 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4A 520",
    "titel": "Vorlauftemperatur über Maximalwert",
    "ursache": [
     "Die Kesseltemperatur hat die Temperatur des STB erreicht (nur bei ungünstiger Hydraulik)"
    ],
    "abhilfe": [
     "Hydraulik prüfen",
     "Rückschlagventil im Heizkreis prüfen, ggf. nachrüsten",
     "Schwerkraftbremsen in Arbeitsstellung?",
     "Prüfen, ob Luft im System ist"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4U 521",
    "titel": "Fühlerdifferenz Kesselvorlauffühler",
    "ursache": [
     "Die 2 Fühlerelemente im Vorlauftemperaturfühler zeigen eine zu große Differenz"
    ],
    "abhilfe": [
     "Prüfen, ob Vor- und Rücklauf richtig angeschlossen sind",
     "Steckverbindungen am Vorlauffühler und Feuerungsautomat auf Verschmutzung prüfen",
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4U 522",
    "titel": "Kurzschluss zwischen Kesselvorlauffühler 1 und 2",
    "ursache": [
     "Am Vorlauftemperaturfühler wurde eine zu hohe Temperatur (≥ +130 °C) gemessen"
    ],
    "abhilfe": [
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen",
     "Fühlerkabel prüfen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4U 524",
    "titel": "Kurzschluss Kesselvorlauffühler",
    "ursache": [
     "Am Vorlauftemperaturfühler wurde eine zu hohe Temperatur (≥ +130 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung und Steckverbindungen prüfen, ggf. austauschen",
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4Y 523",
    "titel": "Unterbrechung Kesselvorlauffühler",
    "ursache": [
     "Am Vorlauftemperaturfühler wurde eine zu niedrige Temperatur (≤ −5 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung und Steckverbindungen prüfen, ggf. austauschen",
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "5L 542",
    "titel": "Kommunikation unvollständig",
    "ursache": [
     "Fehlerhafte Kommunikation zwischen MX25 und Feuerungsautomat"
    ],
    "abhilfe": [
     "Verkabelung und Steckverbindungen zwischen Feuerungsautomat und MX25 prüfen",
     "MX25 austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "5L 543",
    "titel": "Keine Kommunikation",
    "ursache": [
     "Keine Kommunikation zwischen MX25 und Feuerungsautomat",
     "Feuerungsautomat ist im Notbetrieb"
    ],
    "abhilfe": [
     "Zuerst prüfen, ob 7P 549 vorliegt",
     "Verkabelung und Steckverbindungen zwischen Feuerungsautomat und MX25 prüfen",
     "MX25 austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "5P 552",
    "titel": "Zu viele Entriegelungen über Schnittstelle",
    "ursache": [
     "In kurzer Zeit wurden zu viele Entriegelungen über die Schnittstelle empfangen"
    ],
    "abhilfe": [
     "Prüfen, ob die Taste reset am Regelgerät klemmt"
    ],
    "hinweis": "Entstörung nur über die Taste reset am Feuerungsautomat. Verriegelnd (V)."
   },
   {
    "code": "6C 509",
    "titel": "Eingang Flammenfühler defekt",
    "ursache": [
     "Bei der Prüfung der Eingangsbeschaltung des Flammenfühlers wurde ein Fehler erkannt"
    ],
    "abhilfe": [
     "Position des Flammenfühlers prüfen (Fremdlicht?)",
     "Druckwächter zurücksetzen (Kap. 27.3.2)",
     "Kontakt Flammenfühler und Stecker am Feuerungsautomat prüfen, ggf. tauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6C 519",
    "titel": "Kein Flammenabriss bei Nachbelüftung",
    "ursache": [
     "Während der Nachbelüftung ging das Flammensignal nicht aus"
    ],
    "abhilfe": [
     "Stecker Magnetventil 1. Stufe am Feuerungsautomat abziehen und im Menü Monitor prüfen, ob ein Flammensignal erkannt wird",
     "Wenn ja: Magnetventil 1. Stufe oder Flammenfühler austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6L 512",
    "titel": "Flammenabriss in der Sicherheitszeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Sicherheitszeit aus"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6L 513",
    "titel": "Flammenabriss in der Nachzündzeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Nachzündzeit aus"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6L 517",
    "titel": "Flammenabriss im Betrieb 1. Stufe",
    "ursache": [
     "Das Flammensignal ging im Betrieb der 1. Stufe aus"
    ],
    "abhilfe": [
     "Betriebsbedingungen im Aufstellraum prüfen (Temperatur, Anschlussspannung)",
     "Ggf. Brennermotor abkühlen lassen"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6L 553",
    "titel": "Zu viele Flammenabrisse",
    "ursache": [
     "15 Flammenabrisse direkt hintereinander"
    ],
    "abhilfe": [
     "Maßnahmen wie bei 6L 672 und 6U 597"
    ],
    "hinweis": "Entstörung nur über die Taste reset am Feuerungsautomat. Verriegelnd (V)."
   },
   {
    "code": "6L 670",
    "titel": "Flammenabriss in der Sicherheitszeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Sicherheitszeit aus"
    ],
    "abhilfe": [
     "Maßnahmen wie bei 6L 672"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6L 671",
    "titel": "Flammenabriss in der Nachzündzeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Nachzündzeit aus"
    ],
    "abhilfe": [
     "Maßnahmen wie bei 6L 672"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6L 672",
    "titel": "Flammenabriss im Betrieb 1. Stufe",
    "ursache": [
     "Das Flammensignal ging im Betrieb der 1. Stufe aus"
    ],
    "abhilfe": [
     "Zuluft-/Abgasweg auf Blockierung prüfen",
     "Druckwächter zurücksetzen (Kap. 27.3.2)",
     "Heizkessel auf Verschmutzung prüfen",
     "Störungsspeicher der blockierenden Störungen auslesen",
     "Ölversorgung prüfen",
     "Flammensignal und Flammenfühler prüfen",
     "Brennereinstellung und Brennerdüsen prüfen",
     "Ölabschlussventil des Ölvorwärmers prüfen",
     "Mischsystem prüfen",
     "Raumluftunabhängig: CO2/CO in der Zuluft messen, Abgassystem ggf. abdichten"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6U 511",
    "titel": "Keine Flamme in der Sicherheitszeit",
    "ursache": [
     "Innerhalb der Sicherheitszeit wurde kein Flammensignal erkannt"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6U 597",
    "titel": "Keine Flamme in der Sicherheitszeit",
    "ursache": [
     "Innerhalb der Sicherheitszeit kein Flammensignal",
     "Druckwächter hat ausgelöst",
     "Abgas-/Zuluftweg blockiert",
     "Fehlerhafte Ölversorgung",
     "Fehlerhafte Brennereinstellung oder Brennerkomponenten"
    ],
    "abhilfe": [
     "Prüfen, ob der Druckwächter am Brenner ausgelöst hat",
     "Zuluftansaug-/Abgasaustrittsöffnungen und Abgas-/Zuluftweg auf Blockierung prüfen",
     "Betriebsbedingungen im Aufstellraum prüfen (Temperatur, Anschlussspannung)",
     "Heizkessel auf Verschmutzung prüfen",
     "Ölversorgung prüfen",
     "Flammensignal über die Bedieneinheit prüfen",
     "Flammenfühler auf Verschmutzung prüfen",
     "Zündung per Funktions-/Relaistest prüfen",
     "Abstand und Zustand der Zündelektroden prüfen",
     "Brennereinstellung laut Einstelltabelle prüfen",
     "Brennerdüsen prüfen, ggf. tauschen",
     "Ölabschlussventil des Ölvorwärmers prüfen",
     "Mischsystem prüfen, ggf. reinigen",
     "Magnetventil prüfen, ggf. tauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6Y 510",
    "titel": "Fremdlicht bei Vorbelüftung",
    "ursache": [
     "Während der Vorbelüftung wurde ein Flammensignal erkannt"
    ],
    "abhilfe": [
     "Position des Flammenfühlers prüfen (Fremdlicht?)",
     "Flammenfühler abziehen, abdunkeln, Startversuch: kommt wieder 6Y 510, Flammenfühler tauschen",
     "Magnetventil prüfen",
     "Kontakt Flammenfühler/Stecker prüfen, ggf. Feuerungsautomat tauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "7A 550",
    "titel": "Unterspannung",
    "ursache": [
     "Die Netzspannung ist zu niedrig"
    ],
    "abhilfe": [
     "Ggf. Spannungsversorgung prüfen"
    ],
    "hinweis": "Feuerungsautomat startet, sobald die Netzspannung ausreicht. Blockierend (B)."
   },
   {
    "code": "7A 551",
    "titel": "Spannungsunterbrechung",
    "ursache": [
     "Die Netzspannung war kurz unterbrochen"
    ],
    "hinweis": "Keine Maßnahme nötig. Blockierend (B)."
   },
   {
    "code": "7P 549",
    "titel": "Sicherheitskette offen",
    "ursache": [
     "Das Sicherheitsorgan an Klemme 17/18 oder die Überlaufsicherung der Neutralisationseinrichtung hat angesprochen"
    ],
    "abhilfe": [
     "Abgasweg, Siphon und Neutralisationseinrichtung auf Verstopfung prüfen",
     "Zuluft-/Abgasweg auf Blockierung prüfen",
     "Sicherheitsorgan prüfen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "8Y 583",
    "titel": "Externe Verriegelung",
    "ursache": [
     "Umschaltmodul: Festbrennstoffkessel ist in Betrieb"
    ],
    "hinweis": "Keine Störung, sondern Sperre des Öl-/Gaskessels. Blockierend (B)."
   },
   {
    "code": "9Y 500",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Keine Spannung am Sicherheitsrelais"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "9Y 501",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Sicherheitsrelais hängt"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "9Y 502",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Keine Spannung am Brennstoffrelais 1"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "9Y 503",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Brennstoffrelais 1 hängt"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "A01 800",
    "titel": "Außentemperaturfühler defekt",
    "ursache": [
     "Temperaturfühler falsch angeschlossen oder angebracht",
     "Bruch oder Kurzschluss der Fühlerleitung",
     "Temperaturfühler defekt"
    ],
    "abhilfe": [
     "Fühleranschluss, Fühlerleitung und Anbringung prüfen",
     "Widerstandswert mit Fühlerkennlinie vergleichen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "A01 808",
    "titel": "Warmwasserfühler 1 defekt",
    "ursache": [
     "Temperaturfühler falsch angeschlossen oder angebracht",
     "Bruch oder Kurzschluss der Fühlerleitung",
     "Temperaturfühler defekt"
    ],
    "abhilfe": [
     "Fühleranschluss, Fühlerleitung und Anbringung am Speicher prüfen",
     "Widerstandswert mit Fühlerkennlinie vergleichen"
    ],
    "hinweis": "Ggf. Warmwasserfunktion deaktivieren. Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "A01 810",
    "titel": "Warmwasser bleibt kalt",
    "ursache": [
     "Ständige Zapfung oder Leckage",
     "Temperaturfühler falsch angeschlossen/angebracht oder defekt",
     "Bruch oder Kurzschluss der Fühlerleitung",
     "Speicherladepumpe falsch angeschlossen oder defekt"
    ],
    "abhilfe": [
     "Leckage beseitigen",
     "Fühleranschluss, Leitung und Anbringung prüfen",
     "Widerstandswert mit Fühlerkennlinie vergleichen",
     "Speicherladepumpe per Funktionstest prüfen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "A01 845",
    "titel": "Hydraulische Konfiguration nicht unterstützt",
    "ursache": [
     "Der Wärmeerzeuger unterstützt die eingestellte Hydraulik nicht (z. B. mehr Pumpenausgänge nötig als vorhanden)"
    ],
    "abhilfe": [
     "Warmwasser bzw. Heizkreis 1 auf Modul konfigurieren oder deinstallieren",
     "Systempumpe auf „Keine“ stellen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "AD1 818",
    "titel": "Wärmeerzeuger bleibt kalt",
    "ursache": [
     "Kessel bleibt trotz Brenner an eine bestimmte Zeit unter der Pumpenlogiktemperatur"
    ],
    "abhilfe": [
     "Anlagenauslegung und Pumpenparameter in der Bedieneinheit prüfen bzw. korrigieren",
     "Rückschlagventil prüfen, ggf. nachrüsten",
     "Schwerkraftbremsen in Arbeitsstellung?"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "AD1 819",
    "titel": "Ölvorwärmer Dauersignal",
    "ursache": [
     "Freigabesignal vom Ölvorwärmer, obwohl er ausgeschaltet ist"
    ],
    "abhilfe": [
     "Ölvorwärmer austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "AD1 820",
    "titel": "Öl zu kalt",
    "ursache": [
     "Der Ölvorwärmer meldet nicht rechtzeitig, dass das Öl Betriebstemperatur hat"
    ],
    "abhilfe": [
     "Verbindungsleitung zum Ölvorwärmer prüfen",
     "Ölvorwärmer austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "EE",
    "titel": "Interne Störung",
    "ursache": [
     "Interne Störung des Feuerungsautomaten"
    ],
    "abhilfe": [
     "Entstörtaste am Feuerungsautomaten drücken",
     "Tritt sie öfter auf: Bosch-Service mit Fehlercode kontaktieren"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "LL 571",
    "titel": "Zu viele Wiederanläufe trotz Entriegelung",
    "ursache": [
     "15 Wiederanläufe direkt hintereinander, das Problem bestand nach den Entriegelungen weiter"
    ],
    "abhilfe": [
     "Problem beseitigen"
    ],
    "hinweis": "Entstörung nur über die Entstörtaste am Feuerungsautomat. Verriegelnd (V)."
   },
   {
    "code": "H08 1018",
    "titel": "Servicezeit abgelaufen",
    "ursache": [
     "Das eingestellte Wartungsdatum ist erreicht"
    ],
    "abhilfe": [
     "Wartung durchführen"
    ],
    "hinweis": "Serviceanzeige (Tab. 25)."
   }
  ]
 },
 "bosch-olio-condens-7000-f-30": {
  "quelle": {
   "titel": "Bosch Olio Condens 7000F Installationsanleitung für den Fachmann (6720887163, 2024/11), Tab. 26 Sicherheitsabschaltungen",
   "url": "https://assets.heizung-billiger.de/documents/bomaim_6720887163-000-00.pdf"
  },
  "stand": "2024/11",
  "hinweis": "Angezeigt werden Service-Code und Fehlercode, z. B. 6U 597. Die Art steht jeweils unten: V = verriegelnd, B = blockierend, A = Anlagenstörung. Die Anleitung 6720887163 gilt für alle Kesselgrößen OC7000F 18 bis 49.",
  "codes": [
   {
    "code": "1C 526",
    "titel": "Fühlerdifferenz Abgastemperaturfühler",
    "ursache": [
     "Die 2 Fühlerelemente im Abgastemperaturfühler zeigen eine zu große Differenz"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1F 525",
    "titel": "Abgastemperatur über Maximalwert",
    "ursache": [
     "Die Abgastemperatur hat die Auslösetemperatur des Sicherheitstemperaturbegrenzers erreicht"
    ],
    "abhilfe": [
     "Heizkessel auf Verschmutzung prüfen, ggf. reinigen",
     "Position des Abgastemperaturfühlers prüfen, ggf. reinigen",
     "Steckverbindung prüfen, Kontaktprobleme beseitigen",
     "Fühlerwerte prüfen, ggf. Temperaturfühler austauschen",
     "Spannungswerte am Temperaturfühler prüfen, ggf. Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1H 530",
    "titel": "Abgastemperatur zu hoch",
    "ursache": [
     "Kessel und/oder Abgaswärmetauscher verschmutzt"
    ],
    "abhilfe": [
     "Heizkessel auf Verschmutzung prüfen, ggf. reinigen",
     "Position des Abgastemperaturfühlers prüfen, ggf. reinigen",
     "Steckverbindung prüfen, Kontaktprobleme beseitigen",
     "Fühlerwerte prüfen, ggf. Temperaturfühler austauschen",
     "Spannungswerte am Temperaturfühler prüfen, ggf. Feuerungsautomat austauschen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "1L 527",
    "titel": "Kurzschluss zwischen Abgasfühler 1 und 2",
    "ursache": [
     "Im Testmodus für den Fühler wurde ein Fehler festgestellt"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1L 529",
    "titel": "Kurzschluss Abgastemperaturfühler",
    "ursache": [
     "Am Abgastemperaturfühler wurde eine zu hohe Temperatur (≥ +150 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1P 528",
    "titel": "Unterbrechung Abgastemperaturfühler",
    "ursache": [
     "Am Abgastemperaturfühler wurde eine zu niedrige Temperatur (≤ −5 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4A 520",
    "titel": "Vorlauftemperatur über Maximalwert",
    "ursache": [
     "Die Kesseltemperatur hat die Temperatur des STB erreicht (nur bei ungünstiger Hydraulik)"
    ],
    "abhilfe": [
     "Hydraulik prüfen",
     "Rückschlagventil im Heizkreis prüfen, ggf. nachrüsten",
     "Schwerkraftbremsen in Arbeitsstellung?",
     "Prüfen, ob Luft im System ist"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4U 521",
    "titel": "Fühlerdifferenz Kesselvorlauffühler",
    "ursache": [
     "Die 2 Fühlerelemente im Vorlauftemperaturfühler zeigen eine zu große Differenz"
    ],
    "abhilfe": [
     "Prüfen, ob Vor- und Rücklauf richtig angeschlossen sind",
     "Steckverbindungen am Vorlauffühler und Feuerungsautomat auf Verschmutzung prüfen",
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4U 522",
    "titel": "Kurzschluss zwischen Kesselvorlauffühler 1 und 2",
    "ursache": [
     "Am Vorlauftemperaturfühler wurde eine zu hohe Temperatur (≥ +130 °C) gemessen"
    ],
    "abhilfe": [
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen",
     "Fühlerkabel prüfen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4U 524",
    "titel": "Kurzschluss Kesselvorlauffühler",
    "ursache": [
     "Am Vorlauftemperaturfühler wurde eine zu hohe Temperatur (≥ +130 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung und Steckverbindungen prüfen, ggf. austauschen",
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4Y 523",
    "titel": "Unterbrechung Kesselvorlauffühler",
    "ursache": [
     "Am Vorlauftemperaturfühler wurde eine zu niedrige Temperatur (≤ −5 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung und Steckverbindungen prüfen, ggf. austauschen",
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "5L 542",
    "titel": "Kommunikation unvollständig",
    "ursache": [
     "Fehlerhafte Kommunikation zwischen MX25 und Feuerungsautomat"
    ],
    "abhilfe": [
     "Verkabelung und Steckverbindungen zwischen Feuerungsautomat und MX25 prüfen",
     "MX25 austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "5L 543",
    "titel": "Keine Kommunikation",
    "ursache": [
     "Keine Kommunikation zwischen MX25 und Feuerungsautomat",
     "Feuerungsautomat ist im Notbetrieb"
    ],
    "abhilfe": [
     "Zuerst prüfen, ob 7P 549 vorliegt",
     "Verkabelung und Steckverbindungen zwischen Feuerungsautomat und MX25 prüfen",
     "MX25 austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "5P 552",
    "titel": "Zu viele Entriegelungen über Schnittstelle",
    "ursache": [
     "In kurzer Zeit wurden zu viele Entriegelungen über die Schnittstelle empfangen"
    ],
    "abhilfe": [
     "Prüfen, ob die Taste reset am Regelgerät klemmt"
    ],
    "hinweis": "Entstörung nur über die Taste reset am Feuerungsautomat. Verriegelnd (V)."
   },
   {
    "code": "6C 509",
    "titel": "Eingang Flammenfühler defekt",
    "ursache": [
     "Bei der Prüfung der Eingangsbeschaltung des Flammenfühlers wurde ein Fehler erkannt"
    ],
    "abhilfe": [
     "Position des Flammenfühlers prüfen (Fremdlicht?)",
     "Druckwächter zurücksetzen (Kap. 27.3.2)",
     "Kontakt Flammenfühler und Stecker am Feuerungsautomat prüfen, ggf. tauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6C 519",
    "titel": "Kein Flammenabriss bei Nachbelüftung",
    "ursache": [
     "Während der Nachbelüftung ging das Flammensignal nicht aus"
    ],
    "abhilfe": [
     "Stecker Magnetventil 1. Stufe am Feuerungsautomat abziehen und im Menü Monitor prüfen, ob ein Flammensignal erkannt wird",
     "Wenn ja: Magnetventil 1. Stufe oder Flammenfühler austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6L 512",
    "titel": "Flammenabriss in der Sicherheitszeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Sicherheitszeit aus"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6L 513",
    "titel": "Flammenabriss in der Nachzündzeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Nachzündzeit aus"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6L 517",
    "titel": "Flammenabriss im Betrieb 1. Stufe",
    "ursache": [
     "Das Flammensignal ging im Betrieb der 1. Stufe aus"
    ],
    "abhilfe": [
     "Betriebsbedingungen im Aufstellraum prüfen (Temperatur, Anschlussspannung)",
     "Ggf. Brennermotor abkühlen lassen"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6L 553",
    "titel": "Zu viele Flammenabrisse",
    "ursache": [
     "15 Flammenabrisse direkt hintereinander"
    ],
    "abhilfe": [
     "Maßnahmen wie bei 6L 672 und 6U 597"
    ],
    "hinweis": "Entstörung nur über die Taste reset am Feuerungsautomat. Verriegelnd (V)."
   },
   {
    "code": "6L 670",
    "titel": "Flammenabriss in der Sicherheitszeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Sicherheitszeit aus"
    ],
    "abhilfe": [
     "Maßnahmen wie bei 6L 672"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6L 671",
    "titel": "Flammenabriss in der Nachzündzeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Nachzündzeit aus"
    ],
    "abhilfe": [
     "Maßnahmen wie bei 6L 672"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6L 672",
    "titel": "Flammenabriss im Betrieb 1. Stufe",
    "ursache": [
     "Das Flammensignal ging im Betrieb der 1. Stufe aus"
    ],
    "abhilfe": [
     "Zuluft-/Abgasweg auf Blockierung prüfen",
     "Druckwächter zurücksetzen (Kap. 27.3.2)",
     "Heizkessel auf Verschmutzung prüfen",
     "Störungsspeicher der blockierenden Störungen auslesen",
     "Ölversorgung prüfen",
     "Flammensignal und Flammenfühler prüfen",
     "Brennereinstellung und Brennerdüsen prüfen",
     "Ölabschlussventil des Ölvorwärmers prüfen",
     "Mischsystem prüfen",
     "Raumluftunabhängig: CO2/CO in der Zuluft messen, Abgassystem ggf. abdichten"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6U 511",
    "titel": "Keine Flamme in der Sicherheitszeit",
    "ursache": [
     "Innerhalb der Sicherheitszeit wurde kein Flammensignal erkannt"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6U 597",
    "titel": "Keine Flamme in der Sicherheitszeit",
    "ursache": [
     "Innerhalb der Sicherheitszeit kein Flammensignal",
     "Druckwächter hat ausgelöst",
     "Abgas-/Zuluftweg blockiert",
     "Fehlerhafte Ölversorgung",
     "Fehlerhafte Brennereinstellung oder Brennerkomponenten"
    ],
    "abhilfe": [
     "Prüfen, ob der Druckwächter am Brenner ausgelöst hat",
     "Zuluftansaug-/Abgasaustrittsöffnungen und Abgas-/Zuluftweg auf Blockierung prüfen",
     "Betriebsbedingungen im Aufstellraum prüfen (Temperatur, Anschlussspannung)",
     "Heizkessel auf Verschmutzung prüfen",
     "Ölversorgung prüfen",
     "Flammensignal über die Bedieneinheit prüfen",
     "Flammenfühler auf Verschmutzung prüfen",
     "Zündung per Funktions-/Relaistest prüfen",
     "Abstand und Zustand der Zündelektroden prüfen",
     "Brennereinstellung laut Einstelltabelle prüfen",
     "Brennerdüsen prüfen, ggf. tauschen",
     "Ölabschlussventil des Ölvorwärmers prüfen",
     "Mischsystem prüfen, ggf. reinigen",
     "Magnetventil prüfen, ggf. tauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6Y 510",
    "titel": "Fremdlicht bei Vorbelüftung",
    "ursache": [
     "Während der Vorbelüftung wurde ein Flammensignal erkannt"
    ],
    "abhilfe": [
     "Position des Flammenfühlers prüfen (Fremdlicht?)",
     "Flammenfühler abziehen, abdunkeln, Startversuch: kommt wieder 6Y 510, Flammenfühler tauschen",
     "Magnetventil prüfen",
     "Kontakt Flammenfühler/Stecker prüfen, ggf. Feuerungsautomat tauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "7A 550",
    "titel": "Unterspannung",
    "ursache": [
     "Die Netzspannung ist zu niedrig"
    ],
    "abhilfe": [
     "Ggf. Spannungsversorgung prüfen"
    ],
    "hinweis": "Feuerungsautomat startet, sobald die Netzspannung ausreicht. Blockierend (B)."
   },
   {
    "code": "7A 551",
    "titel": "Spannungsunterbrechung",
    "ursache": [
     "Die Netzspannung war kurz unterbrochen"
    ],
    "hinweis": "Keine Maßnahme nötig. Blockierend (B)."
   },
   {
    "code": "7P 549",
    "titel": "Sicherheitskette offen",
    "ursache": [
     "Das Sicherheitsorgan an Klemme 17/18 oder die Überlaufsicherung der Neutralisationseinrichtung hat angesprochen"
    ],
    "abhilfe": [
     "Abgasweg, Siphon und Neutralisationseinrichtung auf Verstopfung prüfen",
     "Zuluft-/Abgasweg auf Blockierung prüfen",
     "Sicherheitsorgan prüfen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "8Y 583",
    "titel": "Externe Verriegelung",
    "ursache": [
     "Umschaltmodul: Festbrennstoffkessel ist in Betrieb"
    ],
    "hinweis": "Keine Störung, sondern Sperre des Öl-/Gaskessels. Blockierend (B)."
   },
   {
    "code": "9Y 500",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Keine Spannung am Sicherheitsrelais"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "9Y 501",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Sicherheitsrelais hängt"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "9Y 502",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Keine Spannung am Brennstoffrelais 1"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "9Y 503",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Brennstoffrelais 1 hängt"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "A01 800",
    "titel": "Außentemperaturfühler defekt",
    "ursache": [
     "Temperaturfühler falsch angeschlossen oder angebracht",
     "Bruch oder Kurzschluss der Fühlerleitung",
     "Temperaturfühler defekt"
    ],
    "abhilfe": [
     "Fühleranschluss, Fühlerleitung und Anbringung prüfen",
     "Widerstandswert mit Fühlerkennlinie vergleichen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "A01 808",
    "titel": "Warmwasserfühler 1 defekt",
    "ursache": [
     "Temperaturfühler falsch angeschlossen oder angebracht",
     "Bruch oder Kurzschluss der Fühlerleitung",
     "Temperaturfühler defekt"
    ],
    "abhilfe": [
     "Fühleranschluss, Fühlerleitung und Anbringung am Speicher prüfen",
     "Widerstandswert mit Fühlerkennlinie vergleichen"
    ],
    "hinweis": "Ggf. Warmwasserfunktion deaktivieren. Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "A01 810",
    "titel": "Warmwasser bleibt kalt",
    "ursache": [
     "Ständige Zapfung oder Leckage",
     "Temperaturfühler falsch angeschlossen/angebracht oder defekt",
     "Bruch oder Kurzschluss der Fühlerleitung",
     "Speicherladepumpe falsch angeschlossen oder defekt"
    ],
    "abhilfe": [
     "Leckage beseitigen",
     "Fühleranschluss, Leitung und Anbringung prüfen",
     "Widerstandswert mit Fühlerkennlinie vergleichen",
     "Speicherladepumpe per Funktionstest prüfen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "A01 845",
    "titel": "Hydraulische Konfiguration nicht unterstützt",
    "ursache": [
     "Der Wärmeerzeuger unterstützt die eingestellte Hydraulik nicht (z. B. mehr Pumpenausgänge nötig als vorhanden)"
    ],
    "abhilfe": [
     "Warmwasser bzw. Heizkreis 1 auf Modul konfigurieren oder deinstallieren",
     "Systempumpe auf „Keine“ stellen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "AD1 818",
    "titel": "Wärmeerzeuger bleibt kalt",
    "ursache": [
     "Kessel bleibt trotz Brenner an eine bestimmte Zeit unter der Pumpenlogiktemperatur"
    ],
    "abhilfe": [
     "Anlagenauslegung und Pumpenparameter in der Bedieneinheit prüfen bzw. korrigieren",
     "Rückschlagventil prüfen, ggf. nachrüsten",
     "Schwerkraftbremsen in Arbeitsstellung?"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "AD1 819",
    "titel": "Ölvorwärmer Dauersignal",
    "ursache": [
     "Freigabesignal vom Ölvorwärmer, obwohl er ausgeschaltet ist"
    ],
    "abhilfe": [
     "Ölvorwärmer austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "AD1 820",
    "titel": "Öl zu kalt",
    "ursache": [
     "Der Ölvorwärmer meldet nicht rechtzeitig, dass das Öl Betriebstemperatur hat"
    ],
    "abhilfe": [
     "Verbindungsleitung zum Ölvorwärmer prüfen",
     "Ölvorwärmer austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "EE",
    "titel": "Interne Störung",
    "ursache": [
     "Interne Störung des Feuerungsautomaten"
    ],
    "abhilfe": [
     "Entstörtaste am Feuerungsautomaten drücken",
     "Tritt sie öfter auf: Bosch-Service mit Fehlercode kontaktieren"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "LL 571",
    "titel": "Zu viele Wiederanläufe trotz Entriegelung",
    "ursache": [
     "15 Wiederanläufe direkt hintereinander, das Problem bestand nach den Entriegelungen weiter"
    ],
    "abhilfe": [
     "Problem beseitigen"
    ],
    "hinweis": "Entstörung nur über die Entstörtaste am Feuerungsautomat. Verriegelnd (V)."
   },
   {
    "code": "H08 1018",
    "titel": "Servicezeit abgelaufen",
    "ursache": [
     "Das eingestellte Wartungsdatum ist erreicht"
    ],
    "abhilfe": [
     "Wartung durchführen"
    ],
    "hinweis": "Serviceanzeige (Tab. 25)."
   }
  ]
 },
 "bosch-olio-condens-7000-f-35": {
  "quelle": {
   "titel": "Bosch Olio Condens 7000F Installationsanleitung für den Fachmann (6720887163, 2024/11), Tab. 26 Sicherheitsabschaltungen",
   "url": "https://assets.heizung-billiger.de/documents/bomaim_6720887163-000-00.pdf"
  },
  "stand": "2024/11",
  "hinweis": "Angezeigt werden Service-Code und Fehlercode, z. B. 6U 597. Die Art steht jeweils unten: V = verriegelnd, B = blockierend, A = Anlagenstörung. Die Anleitung 6720887163 gilt für alle Kesselgrößen OC7000F 18 bis 49.",
  "codes": [
   {
    "code": "1C 526",
    "titel": "Fühlerdifferenz Abgastemperaturfühler",
    "ursache": [
     "Die 2 Fühlerelemente im Abgastemperaturfühler zeigen eine zu große Differenz"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1F 525",
    "titel": "Abgastemperatur über Maximalwert",
    "ursache": [
     "Die Abgastemperatur hat die Auslösetemperatur des Sicherheitstemperaturbegrenzers erreicht"
    ],
    "abhilfe": [
     "Heizkessel auf Verschmutzung prüfen, ggf. reinigen",
     "Position des Abgastemperaturfühlers prüfen, ggf. reinigen",
     "Steckverbindung prüfen, Kontaktprobleme beseitigen",
     "Fühlerwerte prüfen, ggf. Temperaturfühler austauschen",
     "Spannungswerte am Temperaturfühler prüfen, ggf. Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1H 530",
    "titel": "Abgastemperatur zu hoch",
    "ursache": [
     "Kessel und/oder Abgaswärmetauscher verschmutzt"
    ],
    "abhilfe": [
     "Heizkessel auf Verschmutzung prüfen, ggf. reinigen",
     "Position des Abgastemperaturfühlers prüfen, ggf. reinigen",
     "Steckverbindung prüfen, Kontaktprobleme beseitigen",
     "Fühlerwerte prüfen, ggf. Temperaturfühler austauschen",
     "Spannungswerte am Temperaturfühler prüfen, ggf. Feuerungsautomat austauschen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "1L 527",
    "titel": "Kurzschluss zwischen Abgasfühler 1 und 2",
    "ursache": [
     "Im Testmodus für den Fühler wurde ein Fehler festgestellt"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1L 529",
    "titel": "Kurzschluss Abgastemperaturfühler",
    "ursache": [
     "Am Abgastemperaturfühler wurde eine zu hohe Temperatur (≥ +150 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1P 528",
    "titel": "Unterbrechung Abgastemperaturfühler",
    "ursache": [
     "Am Abgastemperaturfühler wurde eine zu niedrige Temperatur (≤ −5 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4A 520",
    "titel": "Vorlauftemperatur über Maximalwert",
    "ursache": [
     "Die Kesseltemperatur hat die Temperatur des STB erreicht (nur bei ungünstiger Hydraulik)"
    ],
    "abhilfe": [
     "Hydraulik prüfen",
     "Rückschlagventil im Heizkreis prüfen, ggf. nachrüsten",
     "Schwerkraftbremsen in Arbeitsstellung?",
     "Prüfen, ob Luft im System ist"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4U 521",
    "titel": "Fühlerdifferenz Kesselvorlauffühler",
    "ursache": [
     "Die 2 Fühlerelemente im Vorlauftemperaturfühler zeigen eine zu große Differenz"
    ],
    "abhilfe": [
     "Prüfen, ob Vor- und Rücklauf richtig angeschlossen sind",
     "Steckverbindungen am Vorlauffühler und Feuerungsautomat auf Verschmutzung prüfen",
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4U 522",
    "titel": "Kurzschluss zwischen Kesselvorlauffühler 1 und 2",
    "ursache": [
     "Am Vorlauftemperaturfühler wurde eine zu hohe Temperatur (≥ +130 °C) gemessen"
    ],
    "abhilfe": [
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen",
     "Fühlerkabel prüfen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4U 524",
    "titel": "Kurzschluss Kesselvorlauffühler",
    "ursache": [
     "Am Vorlauftemperaturfühler wurde eine zu hohe Temperatur (≥ +130 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung und Steckverbindungen prüfen, ggf. austauschen",
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4Y 523",
    "titel": "Unterbrechung Kesselvorlauffühler",
    "ursache": [
     "Am Vorlauftemperaturfühler wurde eine zu niedrige Temperatur (≤ −5 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung und Steckverbindungen prüfen, ggf. austauschen",
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "5L 542",
    "titel": "Kommunikation unvollständig",
    "ursache": [
     "Fehlerhafte Kommunikation zwischen MX25 und Feuerungsautomat"
    ],
    "abhilfe": [
     "Verkabelung und Steckverbindungen zwischen Feuerungsautomat und MX25 prüfen",
     "MX25 austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "5L 543",
    "titel": "Keine Kommunikation",
    "ursache": [
     "Keine Kommunikation zwischen MX25 und Feuerungsautomat",
     "Feuerungsautomat ist im Notbetrieb"
    ],
    "abhilfe": [
     "Zuerst prüfen, ob 7P 549 vorliegt",
     "Verkabelung und Steckverbindungen zwischen Feuerungsautomat und MX25 prüfen",
     "MX25 austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "5P 552",
    "titel": "Zu viele Entriegelungen über Schnittstelle",
    "ursache": [
     "In kurzer Zeit wurden zu viele Entriegelungen über die Schnittstelle empfangen"
    ],
    "abhilfe": [
     "Prüfen, ob die Taste reset am Regelgerät klemmt"
    ],
    "hinweis": "Entstörung nur über die Taste reset am Feuerungsautomat. Verriegelnd (V)."
   },
   {
    "code": "6C 509",
    "titel": "Eingang Flammenfühler defekt",
    "ursache": [
     "Bei der Prüfung der Eingangsbeschaltung des Flammenfühlers wurde ein Fehler erkannt"
    ],
    "abhilfe": [
     "Position des Flammenfühlers prüfen (Fremdlicht?)",
     "Druckwächter zurücksetzen (Kap. 27.3.2)",
     "Kontakt Flammenfühler und Stecker am Feuerungsautomat prüfen, ggf. tauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6C 519",
    "titel": "Kein Flammenabriss bei Nachbelüftung",
    "ursache": [
     "Während der Nachbelüftung ging das Flammensignal nicht aus"
    ],
    "abhilfe": [
     "Stecker Magnetventil 1. Stufe am Feuerungsautomat abziehen und im Menü Monitor prüfen, ob ein Flammensignal erkannt wird",
     "Wenn ja: Magnetventil 1. Stufe oder Flammenfühler austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6L 512",
    "titel": "Flammenabriss in der Sicherheitszeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Sicherheitszeit aus"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6L 513",
    "titel": "Flammenabriss in der Nachzündzeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Nachzündzeit aus"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6L 517",
    "titel": "Flammenabriss im Betrieb 1. Stufe",
    "ursache": [
     "Das Flammensignal ging im Betrieb der 1. Stufe aus"
    ],
    "abhilfe": [
     "Betriebsbedingungen im Aufstellraum prüfen (Temperatur, Anschlussspannung)",
     "Ggf. Brennermotor abkühlen lassen"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6L 553",
    "titel": "Zu viele Flammenabrisse",
    "ursache": [
     "15 Flammenabrisse direkt hintereinander"
    ],
    "abhilfe": [
     "Maßnahmen wie bei 6L 672 und 6U 597"
    ],
    "hinweis": "Entstörung nur über die Taste reset am Feuerungsautomat. Verriegelnd (V)."
   },
   {
    "code": "6L 670",
    "titel": "Flammenabriss in der Sicherheitszeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Sicherheitszeit aus"
    ],
    "abhilfe": [
     "Maßnahmen wie bei 6L 672"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6L 671",
    "titel": "Flammenabriss in der Nachzündzeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Nachzündzeit aus"
    ],
    "abhilfe": [
     "Maßnahmen wie bei 6L 672"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6L 672",
    "titel": "Flammenabriss im Betrieb 1. Stufe",
    "ursache": [
     "Das Flammensignal ging im Betrieb der 1. Stufe aus"
    ],
    "abhilfe": [
     "Zuluft-/Abgasweg auf Blockierung prüfen",
     "Druckwächter zurücksetzen (Kap. 27.3.2)",
     "Heizkessel auf Verschmutzung prüfen",
     "Störungsspeicher der blockierenden Störungen auslesen",
     "Ölversorgung prüfen",
     "Flammensignal und Flammenfühler prüfen",
     "Brennereinstellung und Brennerdüsen prüfen",
     "Ölabschlussventil des Ölvorwärmers prüfen",
     "Mischsystem prüfen",
     "Raumluftunabhängig: CO2/CO in der Zuluft messen, Abgassystem ggf. abdichten"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6U 511",
    "titel": "Keine Flamme in der Sicherheitszeit",
    "ursache": [
     "Innerhalb der Sicherheitszeit wurde kein Flammensignal erkannt"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6U 597",
    "titel": "Keine Flamme in der Sicherheitszeit",
    "ursache": [
     "Innerhalb der Sicherheitszeit kein Flammensignal",
     "Druckwächter hat ausgelöst",
     "Abgas-/Zuluftweg blockiert",
     "Fehlerhafte Ölversorgung",
     "Fehlerhafte Brennereinstellung oder Brennerkomponenten"
    ],
    "abhilfe": [
     "Prüfen, ob der Druckwächter am Brenner ausgelöst hat",
     "Zuluftansaug-/Abgasaustrittsöffnungen und Abgas-/Zuluftweg auf Blockierung prüfen",
     "Betriebsbedingungen im Aufstellraum prüfen (Temperatur, Anschlussspannung)",
     "Heizkessel auf Verschmutzung prüfen",
     "Ölversorgung prüfen",
     "Flammensignal über die Bedieneinheit prüfen",
     "Flammenfühler auf Verschmutzung prüfen",
     "Zündung per Funktions-/Relaistest prüfen",
     "Abstand und Zustand der Zündelektroden prüfen",
     "Brennereinstellung laut Einstelltabelle prüfen",
     "Brennerdüsen prüfen, ggf. tauschen",
     "Ölabschlussventil des Ölvorwärmers prüfen",
     "Mischsystem prüfen, ggf. reinigen",
     "Magnetventil prüfen, ggf. tauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6Y 510",
    "titel": "Fremdlicht bei Vorbelüftung",
    "ursache": [
     "Während der Vorbelüftung wurde ein Flammensignal erkannt"
    ],
    "abhilfe": [
     "Position des Flammenfühlers prüfen (Fremdlicht?)",
     "Flammenfühler abziehen, abdunkeln, Startversuch: kommt wieder 6Y 510, Flammenfühler tauschen",
     "Magnetventil prüfen",
     "Kontakt Flammenfühler/Stecker prüfen, ggf. Feuerungsautomat tauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "7A 550",
    "titel": "Unterspannung",
    "ursache": [
     "Die Netzspannung ist zu niedrig"
    ],
    "abhilfe": [
     "Ggf. Spannungsversorgung prüfen"
    ],
    "hinweis": "Feuerungsautomat startet, sobald die Netzspannung ausreicht. Blockierend (B)."
   },
   {
    "code": "7A 551",
    "titel": "Spannungsunterbrechung",
    "ursache": [
     "Die Netzspannung war kurz unterbrochen"
    ],
    "hinweis": "Keine Maßnahme nötig. Blockierend (B)."
   },
   {
    "code": "7P 549",
    "titel": "Sicherheitskette offen",
    "ursache": [
     "Das Sicherheitsorgan an Klemme 17/18 oder die Überlaufsicherung der Neutralisationseinrichtung hat angesprochen"
    ],
    "abhilfe": [
     "Abgasweg, Siphon und Neutralisationseinrichtung auf Verstopfung prüfen",
     "Zuluft-/Abgasweg auf Blockierung prüfen",
     "Sicherheitsorgan prüfen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "8Y 583",
    "titel": "Externe Verriegelung",
    "ursache": [
     "Umschaltmodul: Festbrennstoffkessel ist in Betrieb"
    ],
    "hinweis": "Keine Störung, sondern Sperre des Öl-/Gaskessels. Blockierend (B)."
   },
   {
    "code": "9Y 500",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Keine Spannung am Sicherheitsrelais"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "9Y 501",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Sicherheitsrelais hängt"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "9Y 502",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Keine Spannung am Brennstoffrelais 1"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "9Y 503",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Brennstoffrelais 1 hängt"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "A01 800",
    "titel": "Außentemperaturfühler defekt",
    "ursache": [
     "Temperaturfühler falsch angeschlossen oder angebracht",
     "Bruch oder Kurzschluss der Fühlerleitung",
     "Temperaturfühler defekt"
    ],
    "abhilfe": [
     "Fühleranschluss, Fühlerleitung und Anbringung prüfen",
     "Widerstandswert mit Fühlerkennlinie vergleichen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "A01 808",
    "titel": "Warmwasserfühler 1 defekt",
    "ursache": [
     "Temperaturfühler falsch angeschlossen oder angebracht",
     "Bruch oder Kurzschluss der Fühlerleitung",
     "Temperaturfühler defekt"
    ],
    "abhilfe": [
     "Fühleranschluss, Fühlerleitung und Anbringung am Speicher prüfen",
     "Widerstandswert mit Fühlerkennlinie vergleichen"
    ],
    "hinweis": "Ggf. Warmwasserfunktion deaktivieren. Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "A01 810",
    "titel": "Warmwasser bleibt kalt",
    "ursache": [
     "Ständige Zapfung oder Leckage",
     "Temperaturfühler falsch angeschlossen/angebracht oder defekt",
     "Bruch oder Kurzschluss der Fühlerleitung",
     "Speicherladepumpe falsch angeschlossen oder defekt"
    ],
    "abhilfe": [
     "Leckage beseitigen",
     "Fühleranschluss, Leitung und Anbringung prüfen",
     "Widerstandswert mit Fühlerkennlinie vergleichen",
     "Speicherladepumpe per Funktionstest prüfen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "A01 845",
    "titel": "Hydraulische Konfiguration nicht unterstützt",
    "ursache": [
     "Der Wärmeerzeuger unterstützt die eingestellte Hydraulik nicht (z. B. mehr Pumpenausgänge nötig als vorhanden)"
    ],
    "abhilfe": [
     "Warmwasser bzw. Heizkreis 1 auf Modul konfigurieren oder deinstallieren",
     "Systempumpe auf „Keine“ stellen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "AD1 818",
    "titel": "Wärmeerzeuger bleibt kalt",
    "ursache": [
     "Kessel bleibt trotz Brenner an eine bestimmte Zeit unter der Pumpenlogiktemperatur"
    ],
    "abhilfe": [
     "Anlagenauslegung und Pumpenparameter in der Bedieneinheit prüfen bzw. korrigieren",
     "Rückschlagventil prüfen, ggf. nachrüsten",
     "Schwerkraftbremsen in Arbeitsstellung?"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "AD1 819",
    "titel": "Ölvorwärmer Dauersignal",
    "ursache": [
     "Freigabesignal vom Ölvorwärmer, obwohl er ausgeschaltet ist"
    ],
    "abhilfe": [
     "Ölvorwärmer austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "AD1 820",
    "titel": "Öl zu kalt",
    "ursache": [
     "Der Ölvorwärmer meldet nicht rechtzeitig, dass das Öl Betriebstemperatur hat"
    ],
    "abhilfe": [
     "Verbindungsleitung zum Ölvorwärmer prüfen",
     "Ölvorwärmer austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "EE",
    "titel": "Interne Störung",
    "ursache": [
     "Interne Störung des Feuerungsautomaten"
    ],
    "abhilfe": [
     "Entstörtaste am Feuerungsautomaten drücken",
     "Tritt sie öfter auf: Bosch-Service mit Fehlercode kontaktieren"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "LL 571",
    "titel": "Zu viele Wiederanläufe trotz Entriegelung",
    "ursache": [
     "15 Wiederanläufe direkt hintereinander, das Problem bestand nach den Entriegelungen weiter"
    ],
    "abhilfe": [
     "Problem beseitigen"
    ],
    "hinweis": "Entstörung nur über die Entstörtaste am Feuerungsautomat. Verriegelnd (V)."
   },
   {
    "code": "H08 1018",
    "titel": "Servicezeit abgelaufen",
    "ursache": [
     "Das eingestellte Wartungsdatum ist erreicht"
    ],
    "abhilfe": [
     "Wartung durchführen"
    ],
    "hinweis": "Serviceanzeige (Tab. 25)."
   }
  ]
 },
 "bosch-olio-condens-7000-f-49": {
  "quelle": {
   "titel": "Bosch Olio Condens 7000F Installationsanleitung für den Fachmann (6720887163, 2024/11), Tab. 26 Sicherheitsabschaltungen",
   "url": "https://assets.heizung-billiger.de/documents/bomaim_6720887163-000-00.pdf"
  },
  "stand": "2024/11",
  "hinweis": "Angezeigt werden Service-Code und Fehlercode, z. B. 6U 597. Die Art steht jeweils unten: V = verriegelnd, B = blockierend, A = Anlagenstörung. Die Anleitung 6720887163 gilt für alle Kesselgrößen OC7000F 18 bis 49.",
  "codes": [
   {
    "code": "1C 526",
    "titel": "Fühlerdifferenz Abgastemperaturfühler",
    "ursache": [
     "Die 2 Fühlerelemente im Abgastemperaturfühler zeigen eine zu große Differenz"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1F 525",
    "titel": "Abgastemperatur über Maximalwert",
    "ursache": [
     "Die Abgastemperatur hat die Auslösetemperatur des Sicherheitstemperaturbegrenzers erreicht"
    ],
    "abhilfe": [
     "Heizkessel auf Verschmutzung prüfen, ggf. reinigen",
     "Position des Abgastemperaturfühlers prüfen, ggf. reinigen",
     "Steckverbindung prüfen, Kontaktprobleme beseitigen",
     "Fühlerwerte prüfen, ggf. Temperaturfühler austauschen",
     "Spannungswerte am Temperaturfühler prüfen, ggf. Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1H 530",
    "titel": "Abgastemperatur zu hoch",
    "ursache": [
     "Kessel und/oder Abgaswärmetauscher verschmutzt"
    ],
    "abhilfe": [
     "Heizkessel auf Verschmutzung prüfen, ggf. reinigen",
     "Position des Abgastemperaturfühlers prüfen, ggf. reinigen",
     "Steckverbindung prüfen, Kontaktprobleme beseitigen",
     "Fühlerwerte prüfen, ggf. Temperaturfühler austauschen",
     "Spannungswerte am Temperaturfühler prüfen, ggf. Feuerungsautomat austauschen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "1L 527",
    "titel": "Kurzschluss zwischen Abgasfühler 1 und 2",
    "ursache": [
     "Im Testmodus für den Fühler wurde ein Fehler festgestellt"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1L 529",
    "titel": "Kurzschluss Abgastemperaturfühler",
    "ursache": [
     "Am Abgastemperaturfühler wurde eine zu hohe Temperatur (≥ +150 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "1P 528",
    "titel": "Unterbrechung Abgastemperaturfühler",
    "ursache": [
     "Am Abgastemperaturfühler wurde eine zu niedrige Temperatur (≤ −5 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung prüfen",
     "Abgastemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4A 520",
    "titel": "Vorlauftemperatur über Maximalwert",
    "ursache": [
     "Die Kesseltemperatur hat die Temperatur des STB erreicht (nur bei ungünstiger Hydraulik)"
    ],
    "abhilfe": [
     "Hydraulik prüfen",
     "Rückschlagventil im Heizkreis prüfen, ggf. nachrüsten",
     "Schwerkraftbremsen in Arbeitsstellung?",
     "Prüfen, ob Luft im System ist"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4U 521",
    "titel": "Fühlerdifferenz Kesselvorlauffühler",
    "ursache": [
     "Die 2 Fühlerelemente im Vorlauftemperaturfühler zeigen eine zu große Differenz"
    ],
    "abhilfe": [
     "Prüfen, ob Vor- und Rücklauf richtig angeschlossen sind",
     "Steckverbindungen am Vorlauffühler und Feuerungsautomat auf Verschmutzung prüfen",
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4U 522",
    "titel": "Kurzschluss zwischen Kesselvorlauffühler 1 und 2",
    "ursache": [
     "Am Vorlauftemperaturfühler wurde eine zu hohe Temperatur (≥ +130 °C) gemessen"
    ],
    "abhilfe": [
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen",
     "Fühlerkabel prüfen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4U 524",
    "titel": "Kurzschluss Kesselvorlauffühler",
    "ursache": [
     "Am Vorlauftemperaturfühler wurde eine zu hohe Temperatur (≥ +130 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung und Steckverbindungen prüfen, ggf. austauschen",
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "4Y 523",
    "titel": "Unterbrechung Kesselvorlauffühler",
    "ursache": [
     "Am Vorlauftemperaturfühler wurde eine zu niedrige Temperatur (≤ −5 °C) gemessen"
    ],
    "abhilfe": [
     "Fühlerleitung und Steckverbindungen prüfen, ggf. austauschen",
     "Vorlauftemperaturfühler austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "5L 542",
    "titel": "Kommunikation unvollständig",
    "ursache": [
     "Fehlerhafte Kommunikation zwischen MX25 und Feuerungsautomat"
    ],
    "abhilfe": [
     "Verkabelung und Steckverbindungen zwischen Feuerungsautomat und MX25 prüfen",
     "MX25 austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "5L 543",
    "titel": "Keine Kommunikation",
    "ursache": [
     "Keine Kommunikation zwischen MX25 und Feuerungsautomat",
     "Feuerungsautomat ist im Notbetrieb"
    ],
    "abhilfe": [
     "Zuerst prüfen, ob 7P 549 vorliegt",
     "Verkabelung und Steckverbindungen zwischen Feuerungsautomat und MX25 prüfen",
     "MX25 austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "5P 552",
    "titel": "Zu viele Entriegelungen über Schnittstelle",
    "ursache": [
     "In kurzer Zeit wurden zu viele Entriegelungen über die Schnittstelle empfangen"
    ],
    "abhilfe": [
     "Prüfen, ob die Taste reset am Regelgerät klemmt"
    ],
    "hinweis": "Entstörung nur über die Taste reset am Feuerungsautomat. Verriegelnd (V)."
   },
   {
    "code": "6C 509",
    "titel": "Eingang Flammenfühler defekt",
    "ursache": [
     "Bei der Prüfung der Eingangsbeschaltung des Flammenfühlers wurde ein Fehler erkannt"
    ],
    "abhilfe": [
     "Position des Flammenfühlers prüfen (Fremdlicht?)",
     "Druckwächter zurücksetzen (Kap. 27.3.2)",
     "Kontakt Flammenfühler und Stecker am Feuerungsautomat prüfen, ggf. tauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6C 519",
    "titel": "Kein Flammenabriss bei Nachbelüftung",
    "ursache": [
     "Während der Nachbelüftung ging das Flammensignal nicht aus"
    ],
    "abhilfe": [
     "Stecker Magnetventil 1. Stufe am Feuerungsautomat abziehen und im Menü Monitor prüfen, ob ein Flammensignal erkannt wird",
     "Wenn ja: Magnetventil 1. Stufe oder Flammenfühler austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6L 512",
    "titel": "Flammenabriss in der Sicherheitszeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Sicherheitszeit aus"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6L 513",
    "titel": "Flammenabriss in der Nachzündzeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Nachzündzeit aus"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6L 517",
    "titel": "Flammenabriss im Betrieb 1. Stufe",
    "ursache": [
     "Das Flammensignal ging im Betrieb der 1. Stufe aus"
    ],
    "abhilfe": [
     "Betriebsbedingungen im Aufstellraum prüfen (Temperatur, Anschlussspannung)",
     "Ggf. Brennermotor abkühlen lassen"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6L 553",
    "titel": "Zu viele Flammenabrisse",
    "ursache": [
     "15 Flammenabrisse direkt hintereinander"
    ],
    "abhilfe": [
     "Maßnahmen wie bei 6L 672 und 6U 597"
    ],
    "hinweis": "Entstörung nur über die Taste reset am Feuerungsautomat. Verriegelnd (V)."
   },
   {
    "code": "6L 670",
    "titel": "Flammenabriss in der Sicherheitszeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Sicherheitszeit aus"
    ],
    "abhilfe": [
     "Maßnahmen wie bei 6L 672"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6L 671",
    "titel": "Flammenabriss in der Nachzündzeit",
    "ursache": [
     "Das Flammensignal ging innerhalb der Nachzündzeit aus"
    ],
    "abhilfe": [
     "Maßnahmen wie bei 6L 672"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6L 672",
    "titel": "Flammenabriss im Betrieb 1. Stufe",
    "ursache": [
     "Das Flammensignal ging im Betrieb der 1. Stufe aus"
    ],
    "abhilfe": [
     "Zuluft-/Abgasweg auf Blockierung prüfen",
     "Druckwächter zurücksetzen (Kap. 27.3.2)",
     "Heizkessel auf Verschmutzung prüfen",
     "Störungsspeicher der blockierenden Störungen auslesen",
     "Ölversorgung prüfen",
     "Flammensignal und Flammenfühler prüfen",
     "Brennereinstellung und Brennerdüsen prüfen",
     "Ölabschlussventil des Ölvorwärmers prüfen",
     "Mischsystem prüfen",
     "Raumluftunabhängig: CO2/CO in der Zuluft messen, Abgassystem ggf. abdichten"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6U 511",
    "titel": "Keine Flamme in der Sicherheitszeit",
    "ursache": [
     "Innerhalb der Sicherheitszeit wurde kein Flammensignal erkannt"
    ],
    "hinweis": "Neuer Startversuch durch den Feuerungsautomaten. Blockierend (B)."
   },
   {
    "code": "6U 597",
    "titel": "Keine Flamme in der Sicherheitszeit",
    "ursache": [
     "Innerhalb der Sicherheitszeit kein Flammensignal",
     "Druckwächter hat ausgelöst",
     "Abgas-/Zuluftweg blockiert",
     "Fehlerhafte Ölversorgung",
     "Fehlerhafte Brennereinstellung oder Brennerkomponenten"
    ],
    "abhilfe": [
     "Prüfen, ob der Druckwächter am Brenner ausgelöst hat",
     "Zuluftansaug-/Abgasaustrittsöffnungen und Abgas-/Zuluftweg auf Blockierung prüfen",
     "Betriebsbedingungen im Aufstellraum prüfen (Temperatur, Anschlussspannung)",
     "Heizkessel auf Verschmutzung prüfen",
     "Ölversorgung prüfen",
     "Flammensignal über die Bedieneinheit prüfen",
     "Flammenfühler auf Verschmutzung prüfen",
     "Zündung per Funktions-/Relaistest prüfen",
     "Abstand und Zustand der Zündelektroden prüfen",
     "Brennereinstellung laut Einstelltabelle prüfen",
     "Brennerdüsen prüfen, ggf. tauschen",
     "Ölabschlussventil des Ölvorwärmers prüfen",
     "Mischsystem prüfen, ggf. reinigen",
     "Magnetventil prüfen, ggf. tauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "6Y 510",
    "titel": "Fremdlicht bei Vorbelüftung",
    "ursache": [
     "Während der Vorbelüftung wurde ein Flammensignal erkannt"
    ],
    "abhilfe": [
     "Position des Flammenfühlers prüfen (Fremdlicht?)",
     "Flammenfühler abziehen, abdunkeln, Startversuch: kommt wieder 6Y 510, Flammenfühler tauschen",
     "Magnetventil prüfen",
     "Kontakt Flammenfühler/Stecker prüfen, ggf. Feuerungsautomat tauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "7A 550",
    "titel": "Unterspannung",
    "ursache": [
     "Die Netzspannung ist zu niedrig"
    ],
    "abhilfe": [
     "Ggf. Spannungsversorgung prüfen"
    ],
    "hinweis": "Feuerungsautomat startet, sobald die Netzspannung ausreicht. Blockierend (B)."
   },
   {
    "code": "7A 551",
    "titel": "Spannungsunterbrechung",
    "ursache": [
     "Die Netzspannung war kurz unterbrochen"
    ],
    "hinweis": "Keine Maßnahme nötig. Blockierend (B)."
   },
   {
    "code": "7P 549",
    "titel": "Sicherheitskette offen",
    "ursache": [
     "Das Sicherheitsorgan an Klemme 17/18 oder die Überlaufsicherung der Neutralisationseinrichtung hat angesprochen"
    ],
    "abhilfe": [
     "Abgasweg, Siphon und Neutralisationseinrichtung auf Verstopfung prüfen",
     "Zuluft-/Abgasweg auf Blockierung prüfen",
     "Sicherheitsorgan prüfen"
    ],
    "hinweis": "Blockierend (B)."
   },
   {
    "code": "8Y 583",
    "titel": "Externe Verriegelung",
    "ursache": [
     "Umschaltmodul: Festbrennstoffkessel ist in Betrieb"
    ],
    "hinweis": "Keine Störung, sondern Sperre des Öl-/Gaskessels. Blockierend (B)."
   },
   {
    "code": "9Y 500",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Keine Spannung am Sicherheitsrelais"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "9Y 501",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Sicherheitsrelais hängt"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "9Y 502",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Keine Spannung am Brennstoffrelais 1"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "9Y 503",
    "titel": "Interne Störung Feuerungsautomat",
    "ursache": [
     "Brennstoffrelais 1 hängt"
    ],
    "abhilfe": [
     "Taste Reset drücken",
     "Tritt die Störung wieder auf: Feuerungsautomat austauschen"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "A01 800",
    "titel": "Außentemperaturfühler defekt",
    "ursache": [
     "Temperaturfühler falsch angeschlossen oder angebracht",
     "Bruch oder Kurzschluss der Fühlerleitung",
     "Temperaturfühler defekt"
    ],
    "abhilfe": [
     "Fühleranschluss, Fühlerleitung und Anbringung prüfen",
     "Widerstandswert mit Fühlerkennlinie vergleichen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "A01 808",
    "titel": "Warmwasserfühler 1 defekt",
    "ursache": [
     "Temperaturfühler falsch angeschlossen oder angebracht",
     "Bruch oder Kurzschluss der Fühlerleitung",
     "Temperaturfühler defekt"
    ],
    "abhilfe": [
     "Fühleranschluss, Fühlerleitung und Anbringung am Speicher prüfen",
     "Widerstandswert mit Fühlerkennlinie vergleichen"
    ],
    "hinweis": "Ggf. Warmwasserfunktion deaktivieren. Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "A01 810",
    "titel": "Warmwasser bleibt kalt",
    "ursache": [
     "Ständige Zapfung oder Leckage",
     "Temperaturfühler falsch angeschlossen/angebracht oder defekt",
     "Bruch oder Kurzschluss der Fühlerleitung",
     "Speicherladepumpe falsch angeschlossen oder defekt"
    ],
    "abhilfe": [
     "Leckage beseitigen",
     "Fühleranschluss, Leitung und Anbringung prüfen",
     "Widerstandswert mit Fühlerkennlinie vergleichen",
     "Speicherladepumpe per Funktionstest prüfen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "A01 845",
    "titel": "Hydraulische Konfiguration nicht unterstützt",
    "ursache": [
     "Der Wärmeerzeuger unterstützt die eingestellte Hydraulik nicht (z. B. mehr Pumpenausgänge nötig als vorhanden)"
    ],
    "abhilfe": [
     "Warmwasser bzw. Heizkreis 1 auf Modul konfigurieren oder deinstallieren",
     "Systempumpe auf „Keine“ stellen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "AD1 818",
    "titel": "Wärmeerzeuger bleibt kalt",
    "ursache": [
     "Kessel bleibt trotz Brenner an eine bestimmte Zeit unter der Pumpenlogiktemperatur"
    ],
    "abhilfe": [
     "Anlagenauslegung und Pumpenparameter in der Bedieneinheit prüfen bzw. korrigieren",
     "Rückschlagventil prüfen, ggf. nachrüsten",
     "Schwerkraftbremsen in Arbeitsstellung?"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "AD1 819",
    "titel": "Ölvorwärmer Dauersignal",
    "ursache": [
     "Freigabesignal vom Ölvorwärmer, obwohl er ausgeschaltet ist"
    ],
    "abhilfe": [
     "Ölvorwärmer austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "AD1 820",
    "titel": "Öl zu kalt",
    "ursache": [
     "Der Ölvorwärmer meldet nicht rechtzeitig, dass das Öl Betriebstemperatur hat"
    ],
    "abhilfe": [
     "Verbindungsleitung zum Ölvorwärmer prüfen",
     "Ölvorwärmer austauschen",
     "Feuerungsautomat austauschen"
    ],
    "hinweis": "Anlagenstörung (A): Kessel ggf. mit Einschränkungen in Betrieb."
   },
   {
    "code": "EE",
    "titel": "Interne Störung",
    "ursache": [
     "Interne Störung des Feuerungsautomaten"
    ],
    "abhilfe": [
     "Entstörtaste am Feuerungsautomaten drücken",
     "Tritt sie öfter auf: Bosch-Service mit Fehlercode kontaktieren"
    ],
    "hinweis": "Verriegelnd (V)."
   },
   {
    "code": "LL 571",
    "titel": "Zu viele Wiederanläufe trotz Entriegelung",
    "ursache": [
     "15 Wiederanläufe direkt hintereinander, das Problem bestand nach den Entriegelungen weiter"
    ],
    "abhilfe": [
     "Problem beseitigen"
    ],
    "hinweis": "Entstörung nur über die Entstörtaste am Feuerungsautomat. Verriegelnd (V)."
   },
   {
    "code": "H08 1018",
    "titel": "Servicezeit abgelaufen",
    "ursache": [
     "Das eingestellte Wartungsdatum ist erreicht"
    ],
    "abhilfe": [
     "Wartung durchführen"
    ],
    "hinweis": "Serviceanzeige (Tab. 25)."
   }
  ]
 },
 "vaillant-arotherm-plus-vwl-35-8-1": {
  "hinweis": "Laut Installationsanleitung der Außeneinheit (8000041775_04) erscheinen Fehlercodes am Regler der Inneneinheit. Die Tabelle steht in der Installationsanleitung der Inneneinheit, die hier noch nicht ausgewertet ist."
 },
 "vaillant-arotherm-plus-vwl-55-8-1": {
  "hinweis": "Laut Installationsanleitung der Außeneinheit (8000041775_04) erscheinen Fehlercodes am Regler der Inneneinheit. Die Tabelle steht in der Installationsanleitung der Inneneinheit, die hier noch nicht ausgewertet ist."
 },
 "buderus-logatherm-wlw186i-12-ar": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "bosch-compress-cs8800iaw-13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "bosch-compress-cs8800iaw-15": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "idm-aero-alm-4-12": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "idm-aero-alm-6-15": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "mitsubishi-ecodan-puz-wz85yaa": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "mitsubishi-ecodan-puz-wz100yaa": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "mitsubishi-ecodan-puz-wz120yaa": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "buderus-logano-plus-kb195i-2-25": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "eta-epe-9": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "eta-epe-11": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "eta-epe-13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "eta-epe-15": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "eta-epe-18": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "eta-epe-20": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "eta-epe-26": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "eta-epe-32": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "eta-epe-40": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "eta-epe-46": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "eta-epe-51": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "eta-epe-56": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-151-a04": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-151-a06": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-151-a08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-151-a10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-151-a13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-151-a16": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-compact-151-a04": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-compact-151-a06": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-compact-151-a08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-compact-151-a10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-compact-151-a13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-compact-151-a16": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-hybrid-151-a04": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-hybrid-151-a06": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-hybrid-151-a08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-hybrid-151-a10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-hybrid-151-a13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-150-a-hybrid-151-a16": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-hybrid-251-a04": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-hybrid-251-a06": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-hybrid-251-a08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-hybrid-251-a10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-hybrid-251-a13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-hybrid-251-a16": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-hybrid-251-a19": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-compact-251-a04": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-compact-251-a06": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-compact-251-a08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-compact-251-a10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-compact-251-a13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-compact-251-a16": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-compact-251-a19": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-251-a13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-251-a16": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-251-a19": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-151-a-151-a04": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-151-a-151-a06": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-151-a-151-a08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-151-a-151-a10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-151-a-151-a13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-151-a-151-a16": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-252-a-251-a04": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-252-a-251-a06": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-252-a-251-a08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-252-a-251-a10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-252-a-251-a13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-252-a-251-a16": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-252-a-251-a19": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-ah-252-a04": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-ah-252-a06": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-ah-252-a08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-ah-252-a10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-ah-252-a13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-ah-252-a16": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-ah-252-a19": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-a-ie-baugroesse-06": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-a-ie-baugroesse-08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-a-ie-baugroesse-10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-a-ie-baugroesse-12": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-a-pro-251-a40": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-a-awci-ac-201-a10-innenaufstellung": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-a-pro-201-a032": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-a-pro-202-a064": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-a-pro-204-a128": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-a-201-a04": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-a-201-a06": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-a-201-a08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-a-201-a10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-a-201-a13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-a-201-a16": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-222-a-221-a04": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-222-a-221-a06": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-222-a-221-a08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-222-a-221-a10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-222-a-221-a13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-222-a-221-a16": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-350-a-351-a10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-350-a-351-a14": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-350-a-351-a20": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-300-a-302-b25": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-300-a-302-b40": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-300-a-302-b60": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-300-a-301-b11": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-300-a-301-b14": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-s-201-d10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-s-201-d13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-s-201-d16": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-222-s-221-c10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-222-s-221-c13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-222-s-221-c16": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-s-201-e08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-s-201-e10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-222-s-221-e08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-222-s-221-e10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-sh-252-b08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-sh-252-b10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-s-252-a10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-s-252-a13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-250-s-252-a16": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-g-201-b06": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-g-201-b08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-g-201-b10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-g-201-b13": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-200-g-201-b17": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-300-g-301-a21": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-300-g-301-a29": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-300-g-301-a45": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-350-g-351-b20": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-350-g-351-b27": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-350-g-351-b33": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-350-g-351-b42": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-222-g-221-b06": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-222-g-221-b08": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-222-g-221-b10": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-333-g-331-c06": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-333-g-331-c12": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-300-g-301-c06": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-300-g-301-c12": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-300-g-301-c16": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-222-si-awbs-m-e-ac-221-e08-i": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-060-a-t0e-r290-254-l": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-060-a-t0s-r290-251-l": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-060-a-t0e-r290-178-l": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-262-a-t2e-r290": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-262-a-t2h-r290": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocal-262-a-t2w-r290": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-viessmann-dhw-booster-hp-170-l": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-200-w-b2hh-11-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-200-w-b2hh-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-200-w-b2hh-25-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-200-w-b2hh-32-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-200-w-b2kh-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-200-w-b2kh-25-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-200-w-b2kh-32-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-300-w-b3hh-11-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-300-w-b3hh-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-300-w-b3hh-25-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-100-w-b1hf-11-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-100-w-b1hf-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-100-w-b1hf-25-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-100-w-b1kf-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-100-w-b1kf-25-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-111-w-b1lg-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-111-w-b1lg-25-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-111-w-b1lg-32-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-222-w-b2lh-11-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-222-w-b2lh-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-222-w-b2lh-25-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-222-w-b2lh-32-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-222-f-b2th-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-222-f-b2th-25-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-222-f-b2th-32-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-222-f-b2sh-11-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-222-f-b2sh-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-222-f-b2sh-25-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-111-f-b1tg-25-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-111-f-b1tg-32-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-111-f-b1sg-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-111-f-b1sg-25-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-111-f-b1sg-32-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-242-f-b2uf-11-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-242-f-b2uf-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-333-f-b3th-11-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-333-f-b3th-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-333-f-b3th-25-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-343-f-b3ug-11-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-343-f-b3ug-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-050-w-b0ha-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-050-w-b0ha-25-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-050-w-b0ka-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-050-w-b0ka-25-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-200-w-b2ha-49-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-200-w-b2ha-60-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-200-w-b2ha-80-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-200-w-b2ha-99-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-200-w-b2ha-120-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-200-w-b2ha-150-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-050-w-bpjc-24-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitodens-050-w-bpjc-33-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitopend-200-w-wh2b-18-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitopend-200-w-wh2b-24-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ci3-81-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ci3-115-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ci3-159-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ci3-242-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ci3-320-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ci3-480-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ci3-562-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ci3-634-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-cru-800-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-cru-1000-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-13-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-19-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-26-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-35-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-45-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-60-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-cr3b-787-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-cr3b-978-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-cr3b-1100-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-cr3b-1400-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-200-cm2-400-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-200-cm2-500-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-200-cm2-620-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-cm3c-87-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-cm3c-115-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-cm3c-142-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-cm3c-186-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-cm3c-246-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-cm3c-311-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ct3u-400-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ct3u-500-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ct3u-630-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ct3b-187-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ct3b-248-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ct3b-314-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ct3b-408-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ct3b-508-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-300-ct3b-635-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-200-cib-80-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-200-cib-120-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-200-cib-160-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-200-cib-200-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-200-cib-240-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-200-cib-280-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitocrossal-200-cib-318-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoladens-300-t-35-4-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoladens-300-t-42-8-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoladens-300-t-53-7-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorondens-200-t-br2a-20-2-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorondens-200-t-br2a-24-6-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorondens-200-t-br2a-28-6-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorondens-200-t-br2a-35-4-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorondens-200-t-br2a-42-8-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorondens-200-t-br2a-53-7-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorondens-200-t-j2ra-67-6-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorondens-200-t-j2ra-85-8-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorondens-200-t-j2ra-107-3-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoradial-300-t-101-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoradial-300-t-129-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoradial-300-t-157-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoradial-300-t-201-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoradial-300-t-263-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoradial-300-t-335-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoradial-300-t-425-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoradial-300-t-545-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-200-90-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-200-120-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-200-150-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-200-200-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-200-270-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-200-350-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-200-440-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-200-560-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-200-700-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-200-900-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-200-1100-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-200-1300-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-200-1600-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-200-1950-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-300-90-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-300-115-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-300-140-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-300-180-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-300-235-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-300-300-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-300-405-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-300-500-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-300-620-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-300-780-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-300-1000-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-300-1250-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-300-1600-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoplex-300-2000-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorond-200-440-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorond-200-500-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorond-200-560-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorond-200-630-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorond-200-700-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorond-200-780-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorond-200-860-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorond-200-950-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitorond-200-1080-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-c-18-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-c-24-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-c-32-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-c-40-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-c-48-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-c-60-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-c-70-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-c-80-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-c-90-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-c-110-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-c-120-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-c-130-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-c-140-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-c-150-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-c-160-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-h-vba4-49-9-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-h-vba4-60-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-h-vba4-70-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-h-vba4-80-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-h-vba6-100-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-h-vba6-110-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-h-vba6-120-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-h-vba6-130-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-h-vba6-140-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 },
 "viessmann-vitoligno-300-h-vba6-150-kw": {
  "hinweis": "Noch keine Herstellerunterlage mit Fehlercode-Tabelle für dieses Gerät ausgewertet. Codes nicht geschätzt."
 }
};
