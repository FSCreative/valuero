// VALUERO — internationalisation (DE default, EN, NL).
//
// Design (kept deliberately cookie-free: Valuero sets no cookies besides the admin session):
//  * German stays at the root (/unterkuenfte). English lives under /en/…, Dutch under /nl/….
//    The URL carries the language, so it is bookmarkable, crawlable (hreflang) and needs no storage.
//  * A middleware strips the prefix, remembers the language in AsyncLocalStorage, and wraps
//    res.send / res.json / res.redirect so that HTML for EN/NL is translated on the way out and
//    internal links get the language prefix.
//  * UI strings live in the tables below as   "Deutsch": ["English", "Nederlands"].
//    Text that is not in a table (partner/CMS content, legal texts) simply stays German.
//  * Strings used by the inline browser scripts live in JS (exposed to the page as window.__T).
const { AsyncLocalStorage } = require("async_hooks");

const LANGS = ["de", "en", "nl"];
const DEFAULT = "de";
const LANG_LABEL = { de: "Deutsch", en: "English", nl: "Nederlands" };
const OG_LOCALE = { de: "de_AT", en: "en_GB", nl: "nl_NL" };
const IN_LANGUAGE = { de: "de-AT", en: "en", nl: "nl" };
const NUM_LOCALE = { de: "de-AT", en: "en-GB", nl: "nl-NL" };

const als = new AsyncLocalStorage();
const store = () => als.getStore() || null;
const getLang = () => (als.getStore() || {}).lang || DEFAULT;

// Paths that are never language-prefixed.
const NO_PREFIX = /^\/(admin|img|media|api|assets|favicon\.svg|sitemap\.xml|robots\.txt|llms\.txt)(\/|\?|#|$)/;
function localizePath(p, lang) {
  lang = lang || getLang();
  if (lang === DEFAULT || typeof p !== "string" || !p.startsWith("/") || p.startsWith("//")) return p;
  if (NO_PREFIX.test(p)) return p;
  if (/^\/(en|nl)(\/|\?|#|$)/.test(p)) return p;
  return "/" + lang + (p === "/" ? "/" : p);
}

/* ------------------------------------------------------------------ */
/* UI strings (server-rendered HTML: text nodes + some attributes)      */
/* ------------------------------------------------------------------ */
const UI = {
  // ---- navigation / footer ----
  "Home": ["Home", "Home"],
  "Unterkünfte": ["Accommodations", "Accommodaties"],
  "Gastronomie": ["Dining", "Eten & drinken"],
  "Veranstaltungen": ["Events", "Evenementen"],
  "Über Valuero": ["About Valuero", "Over Valuero"],
  "Partner werden": ["Become a partner", "Partner worden"],
  "Menü": ["Menu", "Menu"],
  "Gastro": ["Dining", "Eten"],
  "Events": ["Events", "Evenementen"],
  "Über": ["About", "Over"],
  "Hauptnavigation": ["Main navigation", "Hoofdnavigatie"],
  "Entdecken": ["Discover", "Ontdekken"],
  "Beliebte Unterkünfte": ["Popular accommodations", "Populaire accommodaties"],
  "Ferienwohnung Montafon": ["Holiday apartment Montafon", "Vakantieappartement Montafon"],
  "Chalet Montafon": ["Chalet Montafon", "Chalet Montafon"],
  "Appartement Gaschurn": ["Apartment Gaschurn", "Appartement Gaschurn"],
  "Ski-in-Ski-out Montafon": ["Ski-in/ski-out Montafon", "Ski-in-ski-out Montafon"],
  "Ferienwohnung St. Gallenkirch": ["Holiday apartment St. Gallenkirch", "Vakantieappartement St. Gallenkirch"],
  "Urlaub im Montafon": ["Holidays in the Montafon", "Vakantie in het Montafon"],
  "Skiurlaub Montafon": ["Ski holiday Montafon", "Skivakantie Montafon"],
  "Wanderurlaub Montafon": ["Hiking holiday Montafon", "Wandelvakantie Montafon"],
  "Familienurlaub Montafon": ["Family holiday Montafon", "Gezinsvakantie Montafon"],
  "Wellnessurlaub Montafon": ["Wellness holiday Montafon", "Wellnessvakantie Montafon"],
  "Sommerurlaub Montafon": ["Summer holiday Montafon", "Zomervakantie Montafon"],
  "Rechtliches": ["Legal", "Juridisch"],
  "AGB": ["Terms & Conditions", "Algemene voorwaarden"],
  "Datenschutz": ["Privacy policy", "Privacybeleid"],
  "Impressum": ["Legal notice", "Colofon"],
  "Cookie-Einstellungen": ["Cookie settings", "Cookie-instellingen"],
  "Kontakt": ["Contact", "Contact"],
  "Nach oben scrollen": ["Scroll to top", "Naar boven scrollen"],
  "Brotkrumen": ["Breadcrumbs", "Kruimelpad"],
  "Nicht gefunden –": ["Not found –", "Niet gevonden –"],
  "zur Startseite": ["back to the home page", "terug naar de startpagina"],
  "Serverfehler. Bitte später erneut versuchen.": ["Server error. Please try again later.", "Serverfout. Probeer het later opnieuw."],

  // ---- home ----
  "Alle Unterkünfte ansehen": ["View all accommodations", "Alle accommodaties bekijken"],
  "Willkommen": ["Welcome", "Welkom"],
  "Dein Urlaub. Regional kuratiert.": ["Your holiday. Regionally curated.", "Jouw vakantie. Regionaal samengesteld."],
  "Beliebte Suchen": ["Popular searches", "Populaire zoekopdrachten"],
  "Finde deinen Urlaub im Montafon": ["Find your holiday in the Montafon", "Vind jouw vakantie in het Montafon"],
  "Unterkunftstypen": ["Accommodation types", "Accommodatietypen"],
  "Urlaubsarten": ["Types of holiday", "Soorten vakantie"],
  "Orte": ["Places", "Plaatsen"],
  "Genuss & Events": ["Food & events", "Genieten & evenementen"],

  // ---- CMS defaults (used when the admin has not changed the seeded text) ----
  "Dein Urlaubsplatz im Hochmontafon finden.": ["Find your holiday spot in the Hochmontafon.", "Vind jouw vakantieplek in het Hochmontafon."],
  "Sorgfältig ausgewählte Unterkünfte, Gastronomie und Veranstaltungen – mitten im Hochmontafon.": ["Carefully selected accommodations, dining and events – right in the heart of the Hochmontafon.", "Zorgvuldig geselecteerde accommodaties, horeca en evenementen – midden in het Hochmontafon."],
  "Valuero ist deine Tourismusplattform im Hochmontafon. Wir bringen Gäste und regionale Partner zusammen – einfach, persönlich und mit echtem Bergpanorama.": ["Valuero is your tourism platform in the Hochmontafon. We bring guests and regional partners together – simple, personal and with a genuine mountain panorama.", "Valuero is jouw toerismeplatform in het Hochmontafon. Wij brengen gasten en regionale partners samen – eenvoudig, persoonlijk en met een echt bergpanorama."],
  "Ausgewählte Unterkünfte aller Art für deinen Traumurlaub im Hochmontafon.": ["Hand-picked accommodations of every kind for your dream holiday in the Hochmontafon.", "Geselecteerde accommodaties van allerlei soort voor jouw droomvakantie in het Hochmontafon."],
  "Essen & Trinken oder beim gemütlichen Kaffee das Bergpanorama genießen.": ["Eat & drink or enjoy the mountain panorama over a cosy coffee.", "Eten & drinken of genieten van het bergpanorama bij een gezellige koffie."],
  "Wohin während deinem Aufenthalt im Hochmontafon.": ["Where to go during your stay in the Hochmontafon.", "Waar naartoe tijdens je verblijf in het Hochmontafon."],
  "Finde deinen perfekten Urlaubsspot.": ["Find your perfect holiday spot.", "Vind jouw perfecte vakantieplek."],
  "Wir haben da was für euch.": ["We have something for you.", "Wij hebben iets voor jullie."],
  "Unsere Partner bieten alle einen Mindeststandard: Parkplätze, WiFi, Nichtraucher im Haus und TV. Einfach auf den Unterkunftsnamen klicken und direkt auf der jeweiligen Website buchen – so garantieren wir immer die besten Preise. Die Bewertungen basieren auf dem Durchschnitt mehrerer Online-Portale.": ["All our partners offer a minimum standard: parking, Wi-Fi, non-smoking house and TV. Simply click the accommodation name and book directly on its website – that way we always guarantee the best prices. Ratings are based on the average of several online portals.", "Al onze partners bieden een minimumstandaard: parkeerplaats, wifi, rookvrij huis en tv. Klik gewoon op de naam van de accommodatie en boek direct op de betreffende website – zo garanderen we altijd de beste prijzen. De beoordelingen zijn gebaseerd op het gemiddelde van meerdere online portalen."],
  "Hunger oder Durst?": ["Hungry or thirsty?", "Honger of dorst?"],
  "Essen & Trinken oder beim gemütlichen Kaffee das Bergpanorama genießen – unsere gastronomischen Partner im Hochmontafon.": ["Eat & drink or enjoy the mountain panorama over a cosy coffee – our dining partners in the Hochmontafon.", "Eten & drinken of genieten van het bergpanorama bij een gezellige koffie – onze horecapartners in het Hochmontafon."],
  "Wohin im Hochmontafon.": ["Where to go in the Hochmontafon.", "Waar naartoe in het Hochmontafon."],
  "Veranstaltungen, Feste und Highlights während deinem Aufenthalt. Du veranstaltest selbst etwas? Reiche dein Event ein – nach kurzer Prüfung erscheint es hier.": ["Events, festivals and highlights during your stay. Organising something yourself? Submit your event – after a short review it will appear here.", "Evenementen, feesten en hoogtepunten tijdens je verblijf. Organiseer je zelf iets? Dien je evenement in – na een korte controle verschijnt het hier."],
  "Was ist Valuero?": ["What is Valuero?", "Wat is Valuero?"],
  "Valu = Vallüla – der markante Berg am Talende. ero = Luft – die reinste Bergluft im Montafon.": ["Valu = Vallüla – the striking mountain at the end of the valley. ero = air – the purest mountain air in the Montafon.", "Valu = Vallüla – de markante berg aan het einde van het dal. ero = lucht – de zuiverste berglucht van het Montafon."],
  "Deine neue Tourismusplattform im Hochmontafon. Website, Buchungsportal, Marketing – all das bietet Valuero.": ["Your new tourism platform in the Hochmontafon. Website, booking portal, marketing – Valuero offers it all.", "Jouw nieuwe toerismeplatform in het Hochmontafon. Website, boekingsportaal, marketing – Valuero biedt het allemaal."],
  "Einfach. Preiswert. Support.": ["Simple. Affordable. Support.", "Eenvoudig. Voordelig. Support."],
  "Wir übernehmen alles für dich: Vom Design der Website über die Einrichtung der Buchungsplattform bis hin zum laufenden Support und der Bewerbung. Und noch viel besser: alles zum Pauschalpreis!": ["We take care of everything for you: from the website design and setting up the booking platform to ongoing support and promotion. And even better: all for a flat fee!", "Wij nemen alles uit handen: van het ontwerp van de website en het inrichten van het boekingsplatform tot doorlopende support en promotie. En nog beter: alles voor een vaste prijs!"],
  "Marketing. Machen. Wir.": ["Marketing. Done. By us.", "Marketing. Doen. Wij."],
  "Wir bewerben unser Portal online sowie offline, um allen Kunden einen Mehrwert zu bieten – ohne dass eigenes Geld für Werbung eingesetzt werden muss.": ["We promote our portal online and offline to add value for all customers – without you having to spend your own money on advertising.", "Wij promoten ons portaal online en offline om alle klanten meerwaarde te bieden – zonder dat je zelf geld aan reclame hoeft uit te geven."],

  // ---- page titles / meta descriptions ----
  "Urlaub im Montafon – Ferienwohnungen, Chalets & Appartements | VALUERO": ["Holidays in the Montafon – Holiday apartments, chalets & apartments | VALUERO", "Vakantie in het Montafon – Vakantieappartementen, chalets & appartementen | VALUERO"],
  "Unterkünfte im Montafon – Ferienwohnungen & Chalets buchen | VALUERO": ["Accommodations in the Montafon – Book holiday apartments & chalets | VALUERO", "Accommodaties in het Montafon – Vakantieappartementen & chalets boeken | VALUERO"],
  "Unterkünfte | VALUERO": ["Accommodations | VALUERO", "Accommodaties | VALUERO"],
  "Gastronomie | VALUERO": ["Dining | VALUERO", "Eten & drinken | VALUERO"],
  "Veranstaltungen im Montafon – Feste, Konzerte & Highlights | VALUERO": ["Events in the Montafon – Festivals, concerts & highlights | VALUERO", "Evenementen in het Montafon – Feesten, concerten & hoogtepunten | VALUERO"],
  "Über Valuero – Tourismusplattform im Hochmontafon | VALUERO": ["About Valuero – Tourism platform in the Hochmontafon | VALUERO", "Over Valuero – Toerismeplatform in het Hochmontafon | VALUERO"],
  "Impressum | VALUERO": ["Legal notice | VALUERO", "Colofon | VALUERO"],
  "Datenschutz | VALUERO": ["Privacy policy | VALUERO", "Privacybeleid | VALUERO"],
  "AGB | VALUERO": ["Terms & Conditions | VALUERO", "Algemene voorwaarden | VALUERO"],
  "Unterkünfte im Montafon: Ferienwohnungen, Chalets & Appartements mit tagesaktuellen Preisen. Reisedaten wählen, vergleichen und viele direkt online buchen.": ["Accommodations in the Montafon: holiday apartments, chalets & apartments with up-to-date prices. Choose your dates, compare and book many of them directly online.", "Accommodaties in het Montafon: vakantieappartementen, chalets & appartementen met actuele prijzen. Kies je reisdata, vergelijk en boek er veel direct online."],
  "Unterkünfte Montafon, Ferienwohnung Montafon, Chalet Montafon, Appartement Gaschurn, buchen": ["Accommodations Montafon, holiday apartment Montafon, chalet Montafon, apartment Gaschurn, book", "Accommodaties Montafon, vakantieappartement Montafon, chalet Montafon, appartement Gaschurn, boeken"],
  "Gastronomie im Hochmontafon: Restaurants, Cafés, Konditoreien und Pizzerias in Gaschurn und Umgebung – regionale Partner auf VALUERO.": ["Dining in the Hochmontafon: restaurants, cafés, pastry shops and pizzerias in Gaschurn and the surrounding area – regional partners on VALUERO.", "Eten & drinken in het Hochmontafon: restaurants, cafés, banketbakkers en pizzeria's in Gaschurn en omgeving – regionale partners op VALUERO."],
  "Gastronomie Montafon, Restaurant Gaschurn, Café Montafon, Pizzeria Gaschurn": ["Dining Montafon, restaurant Gaschurn, café Montafon, pizzeria Gaschurn", "Eten & drinken Montafon, restaurant Gaschurn, café Montafon, pizzeria Gaschurn"],
  "Veranstaltungen im Montafon: Feste, Zeltfeste, Konzerte und Highlights in Gaschurn und im Hochmontafon – jetzt entdecken.": ["Events in the Montafon: festivals, tent parties, concerts and highlights in Gaschurn and the Hochmontafon – discover them now.", "Evenementen in het Montafon: feesten, tentfeesten, concerten en hoogtepunten in Gaschurn en het Hochmontafon – ontdek ze nu."],
  "Veranstaltungen Montafon, Events Gaschurn, Feste Montafon, Zeltfest": ["Events Montafon, events Gaschurn, festivals Montafon, tent party", "Evenementen Montafon, evenementen Gaschurn, feesten Montafon, tentfeest"],
  "Was ist VALUERO? Deine Tourismusplattform im Hochmontafon – Website, Buchungsportal und Marketing für Unterkünfte und Gastronomie.": ["What is VALUERO? Your tourism platform in the Hochmontafon – website, booking portal and marketing for accommodations and dining.", "Wat is VALUERO? Jouw toerismeplatform in het Hochmontafon – website, boekingsportaal en marketing voor accommodaties en horeca."],

  // ---- search bar / booking tool ----
  "Anreise": ["Check-in", "Aankomst"],
  "Abreise": ["Check-out", "Vertrek"],
  "Erwachsene": ["Adults", "Volwassenen"],
  "Kinder": ["Children", "Kinderen"],
  "Finden": ["Search", "Zoeken"],
  "Alter der Kinder (bei Anreise)": ["Age of children (at check-in)", "Leeftijd van de kinderen (bij aankomst)"],
  "Buchung": ["Booking", "Boeking"],
  "Sichere Buchung über VALUERO": ["Secure booking via VALUERO", "Veilig boeken via VALUERO"],
  "Schließen": ["Close", "Sluiten"],
  "Anrede": ["Title", "Aanhef"],
  "Herr": ["Mr", "Dhr."],
  "Frau": ["Ms", "Mevr."],
  "Divers": ["Other", "Anders"],
  "Vorname *": ["First name *", "Voornaam *"],
  "Nachname *": ["Last name *", "Achternaam *"],
  "E-Mail *": ["Email *", "E-mail *"],
  "Telefon": ["Phone", "Telefoon"],
  "Anmerkungen (optional)": ["Notes (optional)", "Opmerkingen (optioneel)"],
  "z. B. späte Anreise, Kinderbett …": ["e.g. late arrival, cot …", "bijv. late aankomst, kinderbed …"],
  "Ich akzeptiere die": ["I accept the", "Ik accepteer de"],
  "Abbrechen": ["Cancel", "Annuleren"],
  "Jetzt verbindlich buchen": ["Book now (binding)", "Nu bindend boeken"],
  "Filter & Sortierung": ["Filters & sorting", "Filters & sortering"],
  "Filter": ["Filters", "Filters"],
  "Sortierung": ["Sorting", "Sortering"],
  "Empfohlen": ["Recommended", "Aanbevolen"],
  "Preis: aufsteigend": ["Price: low to high", "Prijs: oplopend"],
  "Preis: absteigend": ["Price: high to low", "Prijs: aflopend"],
  "Unterkunftstyp": ["Accommodation type", "Type accommodatie"],
  "Ort": ["Location", "Locatie"],
  "Preis / Nacht": ["Price / night", "Prijs / nacht"],
  "egal": ["any", "maakt niet uit"],
  "Ausstattung": ["Amenities", "Voorzieningen"],
  "Alle": ["All", "Alle"],
  "Zurücksetzen": ["Reset", "Wissen"],
  "Ergebnisse anzeigen": ["Show results", "Resultaten tonen"],
  "Ski-in-Ski-out Gaschurn": ["Ski-in/ski-out Gaschurn", "Ski-in-ski-out Gaschurn"],
  "Lädt…": ["Loading…", "Laden…"],
  "Lädt Unterkünfte…": ["Loading accommodations…", "Accommodaties laden…"],
  "Art": ["Type", "Soort"],
  "Angebot": ["Offering", "Aanbod"],
  "Annehmlichkeiten": ["Amenities", "Voorzieningen"],
  "Keine Einträge für diese Auswahl.": ["No entries for this selection.", "Geen vermeldingen voor deze selectie."],
  "Direkt buchen": ["Book direct", "Direct boeken"],
  "Details & buchen": ["Details & booking", "Details & boeken"],
  "Mehr erfahren": ["Learn more", "Meer informatie"],
  "Anzeige · Liefer-Partner": ["Ad · Delivery partner", "Advertentie · Bezorgpartner"],
  "Lieber liefern lassen?": ["Prefer to have it delivered?", "Liever laten bezorgen?"],
  "Bestell dein Essen online im Montafon –": ["Order your food online in the Montafon –", "Bestel je eten online in het Montafon –"],
  "Lieferung oder Abholung": ["delivery or pick-up", "bezorging of afhalen"],
  "bei lokalen Restaurants.": ["from local restaurants.", "bij lokale restaurants."],
  "Jetzt bei kochdu.at bestellen": ["Order at kochdu.at now", "Nu bestellen bij kochdu.at"],
  "Zu kochdu.at – Essen bestellen im Montafon": ["To kochdu.at – order food in the Montafon", "Naar kochdu.at – eten bestellen in het Montafon"],

  // ---- feature categories & labels ----
  "Beliebt": ["Popular", "Populair"],
  "Küche & Verpflegung": ["Kitchen & meals", "Keuken & maaltijden"],
  "Wellness & Freizeit": ["Wellness & leisure", "Wellness & vrije tijd"],
  "Lage & Aussicht": ["Location & views", "Ligging & uitzicht"],
  "Außenbereich": ["Outdoor area", "Buitenruimte"],
  "Komfort & Technik": ["Comfort & technology", "Comfort & techniek"],
  "Parken & Anreise": ["Parking & arrival", "Parkeren & aankomst"],
  "Familie & Barrierefreiheit": ["Family & accessibility", "Gezin & toegankelijkheid"],
  "WLAN": ["Wi-Fi", "Wifi"],
  "WiFi": ["Wi-Fi", "Wifi"],
  "Parkplatz": ["Parking", "Parkeerplaats"],
  "Haustiere erlaubt": ["Pets allowed", "Huisdieren toegestaan"],
  "Familienfreundlich": ["Family-friendly", "Gezinsvriendelijk"],
  "Nichtraucher": ["Non-smoking", "Rookvrij"],
  "Langzeit möglich": ["Long stays possible", "Langverblijf mogelijk"],
  "Küche": ["Kitchen", "Keuken"],
  "Geschirrspüler": ["Dishwasher", "Vaatwasser"],
  "Kaffeemaschine": ["Coffee machine", "Koffiemachine"],
  "Backofen": ["Oven", "Oven"],
  "Mikrowelle": ["Microwave", "Magnetron"],
  "Frühstück": ["Breakfast", "Ontbijt"],
  "Frühstücksservice": ["Breakfast service", "Ontbijtservice"],
  "Sauna": ["Sauna", "Sauna"],
  "Dampfbad": ["Steam bath", "Stoombad"],
  "Wellness / Spa": ["Wellness / spa", "Wellness / spa"],
  "Pool": ["Pool", "Zwembad"],
  "Whirlpool": ["Hot tub", "Whirlpool"],
  "Fitnessraum": ["Fitness room", "Fitnessruimte"],
  "Ski In & Out": ["Ski-in/ski-out", "Ski-in-ski-out"],
  "Skiraum": ["Ski room", "Skiruimte"],
  "Badewanne": ["Bathtub", "Ligbad"],
  "Fahrradraum": ["Bike storage", "Fietsenstalling"],
  "Bergblick": ["Mountain view", "Uitzicht op de bergen"],
  "Zentrale Lage": ["Central location", "Centrale ligging"],
  "Ruhige Lage": ["Quiet location", "Rustige ligging"],
  "Garten": ["Garden", "Tuin"],
  "Balkon / Terrasse": ["Balcony / terrace", "Balkon / terras"],
  "Grillplatz": ["BBQ area", "Barbecueplek"],
  "Liegestühle": ["Sun loungers", "Ligstoelen"],
  "TV": ["TV", "TV"],
  "Smart-TV": ["Smart TV", "Smart-tv"],
  "Klimaanlage": ["Air conditioning", "Airconditioning"],
  "Heizung": ["Heating", "Verwarming"],
  "Kamin": ["Fireplace", "Open haard"],
  "Waschmaschine": ["Washing machine", "Wasmachine"],
  "Trockner": ["Dryer", "Droger"],
  "Föhn": ["Hairdryer", "Haardroger"],
  "Safe": ["Safe", "Kluis"],
  "Tiefgarage": ["Underground garage", "Ondergrondse garage"],
  "Kostenlose Parkplätze": ["Free parking", "Gratis parkeren"],
  "E-Ladestation": ["EV charging station", "Oplaadpunt voor elektrische auto's"],
  "Kinderbett": ["Cot", "Kinderbed"],
  "Hochstuhl": ["High chair", "Kinderstoel"],
  "Spielplatz": ["Playground", "Speeltuin"],
  "Barrierefrei": ["Wheelchair accessible", "Toegankelijk"],
  "Aufzug": ["Lift", "Lift"],

  // ---- types / badges / tags that appear in the seeded partner data ----
  "Ferienwohnung": ["Holiday apartment", "Vakantieappartement"],
  "Appartements": ["Apartments", "Appartementen"],
  "Pension & Appartements": ["Guesthouse & apartments", "Pension & appartementen"],
  "Yoga & Sauna": ["Yoga & sauna", "Yoga & sauna"],
  "Genießer-Frühstück": ["Gourmet breakfast", "Genieterontbijt"],
  "Yogaraum": ["Yoga room", "Yogaruimte"],
  "Appartement": ["Apartment", "Appartement"],
  "Chalet": ["Chalet", "Chalet"],
  "Bauernhof": ["Farm", "Boerderij"],
  "Eigene Gastro": ["Own restaurant", "Eigen horeca"],
  "Konditorei": ["Pastry shop", "Banketbakkerij"],
  "Café": ["Café", "Café"],
  "Pizzeria": ["Pizzeria", "Pizzeria"],
  "Restaurant": ["Restaurant", "Restaurant"],
  "Kaffee": ["Coffee", "Koffie"],
  "Kuchen": ["Cake", "Gebak"],
  "Drinks": ["Drinks", "Drankjes"],
  "Speisen": ["Dishes", "Gerechten"],
  "Pizza": ["Pizza", "Pizza"],
  "Pasta": ["Pasta", "Pasta"],
  "Gut Bürgerlich": ["Traditional home cooking", "Goed burgerlijk"],
  "Gut bürgerlich": ["Traditional home cooking", "Goed burgerlijk"],
  "Fleischgerichte": ["Meat dishes", "Vleesgerechten"],
  "Alles hausgemacht": ["Everything homemade", "Alles huisgemaakt"],
  "Urige Gaststube": ["Rustic tavern", "Rustieke gaststube"],
  "Pizza & Pasta": ["Pizza & pasta", "Pizza & pasta"],
  "Salate": ["Salads", "Salades"],
  "Terrasse": ["Terrace", "Terras"],
  "Takeaway": ["Takeaway", "Afhalen"],
  "Pizza-Klassiker": ["Pizza classics", "Pizzaklassiekers"],
  "Zeltfest": ["Tent party", "Tentfeest"],
  "Konzert": ["Concert", "Concert"],

  // ---- events ----
  "Aktuell sind keine kommenden Veranstaltungen eingetragen.": ["There are currently no upcoming events listed.", "Er staan momenteel geen komende evenementen vermeld."],
  "Bereits gewesen": ["Past events", "Al geweest"],
  "Ein kleiner Rückblick auf vergangene Highlights.": ["A short look back at past highlights.", "Een kleine terugblik op voorbije hoogtepunten."],
  "Details ansehen": ["View details", "Details bekijken"],
  "Mitmachen": ["Get involved", "Doe mee"],
  "Deine Veranstaltung einreichen": ["Submit your event", "Dien je evenement in"],
  "Reiche dein Event ein – nach kurzer Prüfung durch uns erscheint es auf dieser Seite.": ["Submit your event – after a short review by us it will appear on this page.", "Dien je evenement in – na een korte controle door ons verschijnt het op deze pagina."],
  "Danke! Deine Veranstaltung wurde eingereicht und erscheint nach kurzer Prüfung.": ["Thank you! Your event has been submitted and will appear after a short review.", "Bedankt! Je evenement is ingediend en verschijnt na een korte controle."],
  "Veranstaltungsname *": ["Event name *", "Naam van het evenement *"],
  "Kurze Beschreibung *": ["Short description *", "Korte beschrijving *"],
  "Veranstaltungsort *": ["Event location *", "Locatie van het evenement *"],
  "Art der Veranstaltung *": ["Type of event *", "Soort evenement *"],
  "z. B. Zeltfest, Konzert": ["e.g. tent party, concert", "bijv. tentfeest, concert"],
  "Datum (von) *": ["Date (from) *", "Datum (van) *"],
  "Bis (optional, bei mehrtägigen)": ["Until (optional, for multi-day events)", "Tot (optioneel, bij meerdaagse evenementen)"],
  "Uhrzeit / Zusatz (optional)": ["Time / additional info (optional)", "Tijd / toelichting (optioneel)"],
  "z. B. ab 18 Uhr": ["e.g. from 6 pm", "bijv. vanaf 18.00 uur"],
  "Website (optional)": ["Website (optional)", "Website (optioneel)"],
  "Deine E-Mail (optional, für Rückfragen)": ["Your email (optional, for questions)", "Jouw e-mail (optioneel, voor vragen)"],
  "Bilder (optional – mehrere möglich)": ["Images (optional – several possible)", "Afbeeldingen (optioneel – meerdere mogelijk)"],
  "Mit dem Absenden stimmst du zu, dass wir deine Angaben zur Prüfung und Veröffentlichung der Veranstaltung verarbeiten. Details in unserer": ["By submitting you agree that we process your details to review and publish the event. Details in our", "Door te verzenden ga je ermee akkoord dat wij je gegevens verwerken om het evenement te controleren en te publiceren. Details in onze"],
  "Datenschutzerklärung": ["privacy policy", "privacyverklaring"],
  ". Bitte nur Bilder einreichen, an denen du die Rechte hast.": [". Please only submit images you hold the rights to.", ". Dien alleen afbeeldingen in waarvan je de rechten hebt."],
  "Einreichen": ["Submit", "Indienen"],
  "Zur Veranstaltung": ["To the event", "Naar het evenement"],
  Veranstalter: ["Organiser", "Organisator"],
  Verein: ["Club", "Vereniging"],
  "Termin:": ["Date:", "Datum:"],
  "Ort:": ["Location:", "Locatie:"],
  "Veranstaltung": ["Event", "Evenement"],
  "Aktuell keine Einträge – schau bald wieder vorbei.": ["No entries at the moment – check back soon.", "Momenteel geen vermeldingen – kom snel weer eens kijken."],
  "Weitere Veranstaltungen": ["More events", "Meer evenementen"],

  // ---- about ----
  "Für Partner": ["For partners", "Voor partners"],
  "Du betreibst eine Unterkunft oder Gastronomie im Montafon? Werde Teil von Valuero.": ["Do you run an accommodation or restaurant in the Montafon? Become part of Valuero.", "Heb je een accommodatie of horecazaak in het Montafon? Word onderdeel van Valuero."],
  "Jetzt anfragen": ["Enquire now", "Nu aanvragen"],

  // ---- detail / landing pages ----
  "Unterkunft": ["Accommodation", "Accommodatie"],
  "Zimmer": ["Rooms", "Kamers"],
  "Jetzt buchen": ["Book now", "Nu boeken"],
  "Reisedaten wählen und direkt online buchen.": ["Choose your travel dates and book directly online.", "Kies je reisdata en boek direct online."],
  "Reisedaten wählen und Verfügbarkeit prüfen.": ["Choose your travel dates and check availability.", "Kies je reisdata en controleer de beschikbaarheid."],
  "Verfügbarkeit & Preise": ["Availability & prices", "Beschikbaarheid & prijzen"],
  "Verfügbarkeit & Preise prüfen": ["Check availability & prices", "Beschikbaarheid & prijzen bekijken"],
  "Zur Website": ["To the website", "Naar de website"],
  "Website": ["Website", "Website"],
  "Weitere Unterkünfte": ["More accommodations", "Meer accommodaties"],
  "Ebenfalls beliebt": ["Also popular", "Ook populair"],
  "FAQ": ["FAQ", "Veelgestelde vragen"],
  "Häufige Fragen": ["Frequently asked questions", "Veelgestelde vragen"],
  "Adresse": ["Address", "Adres"],
  "Öffnungszeiten": ["Opening hours", "Openingstijden"],
  "Jetzt online bestellen": ["Order online now", "Nu online bestellen"],
  "Speisekarte": ["Menu", "Menukaart"],
  "Anrufen": ["Call", "Bellen"],
  "Route planen": ["Get directions", "Route plannen"],
  "Art": ["Type", "Soort"],
  "Aktuell keine passenden Einträge – sieh dir alle": ["No matching entries at the moment – see all", "Momenteel geen passende vermeldingen – bekijk alle"],
  "an.": [".", "."],
  "Dieser Text liegt nur auf Deutsch vor und ist in dieser Fassung rechtsverbindlich.": ["This text is only available in German, and the German version is the legally binding one.", "Deze tekst is alleen in het Duits beschikbaar; alleen de Duitse versie is juridisch bindend."],

  // ---- 404 etc. ----
  "Menü öffnen": ["Open menu", "Menu openen"],
  // ---- Unterkunftssuche neu (Suchleiste, Detailseite) ----
  "Gastronomie im Montafon – Restaurants, Cafés & Pizzerias | VALUERO": ["Dining in the Montafon – restaurants, cafés & pizzerias | VALUERO", "Eten & drinken in het Montafon – restaurants, cafés & pizzeria's | VALUERO"],
  "Seite nicht gefunden | VALUERO": ["Page not found | VALUERO", "Pagina niet gevonden | VALUERO"],
  "Diese Seite gibt es nicht (mehr).": ["This page doesn't exist (anymore).", "Deze pagina bestaat niet (meer)."],
  "Vielleicht findest du hier, was du suchst:": ["Maybe you'll find what you're looking for here:", "Misschien vind je hier wat je zoekt:"],
  "Startseite": ["Home", "Startpagina"],
  "Reisedaten": ["Dates", "Reisdata"],
  "Gäste": ["Guests", "Gasten"],
  "Anreise – Abreise": ["Check-in – check-out", "Aankomst – vertrek"],
  "2 Erwachsene": ["2 adults", "2 volwassenen"],
  "Suchen": ["Search", "Zoeken"],
  "Über die Unterkunft": ["About the accommodation", "Over de accommodatie"],
  "Belegung & Reisedaten": ["Availability & dates", "Beschikbaarheid & reisdata"],
  "Storno & Bedingungen": ["Cancellation & terms", "Annulering & voorwaarden"],
  "Preise & Buchung": ["Prices & booking", "Prijzen & boeken"],
  "Zur Website der Unterkunft": ["To the accommodation's website", "Naar de website van de accommodatie"],
  "Größe": ["Size", "Grootte"],
  "Schlafzimmer": ["Bedrooms", "Slaapkamers"],
  "Bäder": ["Bathrooms", "Badkamers"],
  "Check-in": ["Check-in", "Inchecken"],
  "Check-out": ["Check-out", "Uitchecken"],
  "Zimmer & Wohnungen": ["Rooms & apartments", "Kamers & appartementen"],
  "Belegung wird geladen …": ["Loading availability …", "Beschikbaarheid wordt geladen …"],
  "Live-Preis für deine Reisedaten": ["Live price for your dates", "Actuele prijs voor jouw data"],
  "Reisedaten wählen": ["Choose dates", "Reisdata kiezen"],
  "Verfügbarkeit prüfen": ["Check availability", "Beschikbaarheid controleren"],
  "Höchstpreis pro Nacht": ["Maximum price per night", "Maximumprijs per nacht"],
  "Unterkunft suchen": ["Search accommodation", "Accommodatie zoeken"],
  "Gebucht wird direkt beim Gastgeber über die sichere VALUERO-Buchungsseite – mit allen Bedingungen & Zahlungsoptionen auf einen Blick.": ["You book directly with the host via the secure VALUERO booking page – with all terms & payment options at a glance.", "Je boekt rechtstreeks bij de gastheer via de beveiligde VALUERO-boekingspagina – met alle voorwaarden & betaalopties in één oogopslag."],
  "Sichere Buchung über VALUERO – direkt beim Gastgeber.": ["Secure booking via VALUERO – directly with the host.", "Veilig boeken via VALUERO – rechtstreeks bij de gastheer."],
  "Diese Unterkunft bucht ihr direkt über die Website des Gastgebers – dort findet ihr aktuelle Preise und freie Termine.": ["This accommodation is booked directly via the host's website – where you'll find current prices and available dates.", "Deze accommodatie boek je rechtstreeks via de website van de gastheer – daar vind je actuele prijzen en vrije data."],
};

/* Inhalte aus CMS/Partnerdaten (Seitentexte, Beschreibungen, Impressum/AGB/Datenschutz) – exakter Text → [EN, NL].
   Ändert sich der deutsche Text im Admin, greift die Übersetzung nicht mehr (dann hier nachziehen). */
const CONTENT = {
  "Hochmontafon": ["Hochmontafon", "Hochmontafon"],
  "Das Hochmontafon": ["The Hochmontafon", "Het Hochmontafon"],
  "Übersetzung zur Information – rechtsverbindlich ist die deutsche Fassung.": ["Translation for information only – the German version is legally binding.", "Vertaling ter informatie – de Duitse versie is juridisch bindend."],
  "Wähle deine Reisedaten und finde sofort verfügbare Unterkünfte mit tagesaktuellen Preisen – viele direkt hier buchbar. Unsere Partner bieten alle einen Mindeststandard: Parkplatz, WLAN, Nichtraucher im Haus und TV. Ein Klick auf eine Unterkunft öffnet Details und Bilder; Unterkünfte ohne Online-Buchung erkennst du am Website-Button. Die Bewertungen basieren auf dem Durchschnitt mehrerer Online-Portale.": ["Choose your travel dates and instantly find available accommodations with today's prices – many bookable right here. All our partners offer a minimum standard: parking, Wi-Fi, non-smoking house and TV. Click an accommodation to see details and photos; accommodations without online booking are marked with a website button. Ratings are based on the average of several online portals.", "Kies je reisdata en vind direct beschikbare accommodaties met actuele prijzen – veel ervan kun je hier meteen boeken. Al onze partners bieden een minimumstandaard: parkeerplaats, wifi, rookvrij huis en tv. Klik op een accommodatie voor details en foto's; accommodaties zonder online boeken herken je aan de websiteknop. De beoordelingen zijn gebaseerd op het gemiddelde van meerdere online portalen."],
  "Neu errichtete Berghütte (2020) auf rund 1.500 m in Garfrescha oberhalb von St. Gallenkirch – mitten im Skigebiet Silvretta Montafon und in der schönen Maisäß-Landschaft. Modern und gemütlich für bis zu 5 Personen: Ski in & out im Winter, Ruhe und echtes Bergerlebnis im Sommer. Gastgeberin: Barbara Felder & Familie.": ["Newly built mountain hut (2020) at around 1,500 m in Garfrescha above St. Gallenkirch – right in the Silvretta Montafon ski area and the beautiful Maisäß landscape of alpine pastures. Modern and cosy for up to 5 people: ski in & out in winter, peace and a true mountain experience in summer. Host: Barbara Felder & family.", "Nieuw gebouwde berghut (2020) op ca. 1.500 m in Garfrescha boven St. Gallenkirch – midden in skigebied Silvretta Montafon en het prachtige Maisäß-landschap met alpenweiden. Modern en gezellig voor maximaal 5 personen: ski-in/ski-out in de winter, rust en een echte bergbeleving in de zomer. Gastvrouw: Barbara Felder & familie."],
  "Große Gruppen": ["Large groups", "Grote groepen"],
  "Neue Unterkunft ab Dezember 2026": ["New accommodation from December 2026", "Nieuwe accommodatie vanaf december 2026"],
  "Helle Ferienwohnung an der Sonnenseite von Gaschurn: per Schiebewand flexibel von gemütlich-kompakt bis großzügig für bis zu 10 Personen – 130 m², 4 Schlafzimmer, 2 Bäder, Balkon. Nur 2 Min. zur Skibushaltestelle (gratis zur Silvretta Montafon), 10 Min. ins Zentrum. Familiär geführt von Anna & Joel.": ["Bright holiday apartment on the sunny side of Gaschurn: a sliding wall turns it from cosy and compact into spacious for up to 10 people – 130 m², 4 bedrooms, 2 bathrooms, balcony. Just 2 min to the ski bus stop (free to Silvretta Montafon), 10 min to the village centre. Family-run by Anna & Joel.", "Licht vakantieappartement aan de zonzijde van Gaschurn: met een schuifwand flexibel van gezellig-compact tot ruim voor maximaal 10 personen – 130 m², 4 slaapkamers, 2 badkamers, balkon. Slechts 2 min. naar de skibushalte (gratis naar Silvretta Montafon), 10 min. naar het centrum. Familiair gerund door Anna & Joel."],
  "Urlaub am Land bei Familie Wittwer in Gaschurn: gemütliche Ferienwohnung mit echtem Bauernhof-Flair – hier weckt schon mal der Hahn. Viel zu entdecken am Hof und im ganzen Tal, ideal für Familien, Kinder und Vierbeiner. Als BergePLUS-Partner mit täglich wechselndem Erlebnisprogramm für Groß und Klein.": ["Country holidays with the Wittwer family in Gaschurn: a cosy holiday apartment with real farm flair – where the rooster might wake you up. Plenty to discover on the farm and throughout the valley, ideal for families, children and four-legged friends. As a BergePLUS partner with a daily changing activity programme for young and old.", "Plattelandsvakantie bij familie Wittwer in Gaschurn: gezellig vakantieappartement met echte boerderijsfeer – hier word je soms door de haan gewekt. Veel te ontdekken op de boerderij en in het hele dal, ideaal voor gezinnen, kinderen en viervoeters. Als BergePLUS-partner met een dagelijks wisselend activiteitenprogramma voor jong en oud."],
  "Top ausgestattete, kinderfreundliche Ferienwohnungen (Montiel & Grandau) in ruhiger, zentraler Lage in St. Gallenkirch – nahe den Ski- und Wandergebieten der Silvretta Montafon. Gratis WLAN, Parkplätze direkt am Haus, Trockenraum mit Schuhtrockner, Brötchenservice und Busanbindung. Nichtraucherhaus. Gastgeberin: Andrea Lerch.": ["Well-equipped, child-friendly holiday apartments (Montiel & Grandau) in a quiet, central location in St. Gallenkirch – close to the ski and hiking areas of Silvretta Montafon. Free Wi-Fi, parking right at the house, drying room with boot dryer, bread roll service and bus connection. Non-smoking house. Host: Andrea Lerch.", "Uitstekend ingerichte, kindvriendelijke vakantieappartementen (Montiel & Grandau) op een rustige, centrale locatie in St. Gallenkirch – dicht bij de ski- en wandelgebieden van Silvretta Montafon. Gratis wifi, parkeerplaatsen direct bij het huis, droogruimte met schoenendroger, broodjesservice en busverbinding. Rookvrij huis. Gastvrouw: Andrea Lerch."],
  "Vier liebevoll eingerichtete Chalet-Appartements mit alpinem Luxus-Charme in Gaschurn: hochwertige Ausstattung, Infrarotkabine und Salzstein-Schlafzimmer. Großer Garten mit Fass-Sauna und Badefass, Frühstücksservice, beheiztes Skidepot und hundefreundlich – dazu die eigene Gaststube „Blauer Anton“. Gastgeber: Frank & Angelika.": ["Four lovingly furnished chalet apartments with alpine luxury charm in Gaschurn: high-quality furnishings, infrared cabin and salt-stone bedroom. Large garden with barrel sauna and hot tub, breakfast service, heated ski depot and dog-friendly – plus the house's own inn, “Blauer Anton”. Hosts: Frank & Angelika.", "Vier liefdevol ingerichte chalet-appartementen met alpiene luxe-charme in Gaschurn: hoogwaardige inrichting, infraroodcabine en zoutsteen-slaapkamer. Grote tuin met tonsauna en hottub, ontbijtservice, verwarmd skidepot en hondvriendelijk – plus de eigen gelagkamer „Blauer Anton“. Gastheren: Frank & Angelika."],
  "Gemütliche Alphütte auf 1.500 m in der idyllischen Maisäß-Landschaft von Garfrescha, mitten im Skigebiet Silvretta Montafon Nova. Im Winter autofrei, nur per Doppelsessellift erreichbar (Dauerparkplatz an der Talstation) – ideal für Familien. Im Sommer perfekter Ausgangspunkt für Wanderungen und Radtouren.": ["Cosy alpine hut at 1,500 m in the idyllic Maisäß landscape of Garfrescha, right in the Silvretta Montafon Nova ski area. Car-free in winter, reachable only by double chairlift (long-term parking at the valley station) – ideal for families. In summer the perfect starting point for hikes and bike tours.", "Gezellige alpenhut op 1.500 m in het idyllische Maisäß-landschap van Garfrescha, midden in skigebied Silvretta Montafon Nova. In de winter autovrij, alleen bereikbaar met een tweepersoonsstoeltjeslift (langparkeerplaats bij het dalstation) – ideaal voor gezinnen. In de zomer het perfecte vertrekpunt voor wandelingen en fietstochten."],
  "Zimmer und Appartements in Partenen am Tor zur Silvretta – mit regionalem Genießer-Frühstück, finnischer Sauna in heimischem Tannenholz und eigenem Yogaraum. Vier Appartements (30–110 m², vom gemütlichen Schafboden bis zur Chaletwohnung mit Kachelofen) sowie Doppel- und Familienzimmer mit Balkon und Morgensonne, gebaut mit heimischem Holz. Kurze Wege zu den Bergbahnen, Ski- und Trockenraum mit Skischuhtrockner, Parkplatz und WLAN inklusive. Gastgeber: Familie Tschofen, Silvrettastraße 13, 6794 Partenen.": ["Rooms and apartments in Partenen, the gateway to the Silvretta – with a regional gourmet breakfast, a Finnish sauna made of local fir wood and its own yoga room. Four apartments (30–110 m², from the cosy Schafboden to the chalet apartment with tiled stove) plus double and family rooms with balcony and morning sun, built with local wood. Short distances to the mountain railways, ski and drying room with ski boot dryer, parking and Wi-Fi included. Hosts: the Tschofen family, Silvrettastraße 13, 6794 Partenen.", "Kamers en appartementen in Partenen, de poort naar de Silvretta – met een regionaal fijnproeversontbijt, Finse sauna van inheems sparrenhout en een eigen yogaruimte. Vier appartementen (30–110 m², van de gezellige Schafboden tot de chaletwoning met tegelkachel) en twee- en gezinskamers met balkon en ochtendzon, gebouwd met inheems hout. Korte afstand tot de bergbanen, ski- en droogruimte met skischoendroger, parkeerplaats en wifi inbegrepen. Gastheren: familie Tschofen, Silvrettastraße 13, 6794 Partenen."],
  "Hotel-Appartements im traditionellen Chic mitten in Gaschurn: individuell eingerichtete Ferienwohnungen mit viel Holz, edlen Teppichen, Uhren-Sammlerstücken und Antiquitäten – Hotelleistungen ganz nach Wunsch, vom täglichen Brötchenservice und dem Bio-Frühstückskorb „Alla Mama“ vor der Appartementtür bis zur Zwischenreinigung. Kleiner, feiner Wellnessbereich mit finnischer Sauna, Aromadampfbad und Massagen, dazu das Restaurant „Alt Montafon“ im Haus. Zentrale Lage mit Bushaltestelle vor der Tür, nah am Lift. WLAN, Bettwäsche und Handtücher sowie ein Parkplatz pro Appartement inklusive, Tiefgaragenplatz auf Wunsch. Hunde in einzelnen Appartements auf Anfrage willkommen. Dorfstraße 184 e, 6793 Gaschurn.": ["Hotel apartments in traditional chic in the heart of Gaschurn: individually furnished holiday apartments with lots of wood, fine rugs, collectors' clocks and antiques – hotel services as you wish, from the daily bread roll service and the organic “Alla Mama” breakfast basket at your apartment door to mid-stay cleaning. A small but fine wellness area with Finnish sauna, aroma steam bath and massages, plus the “Alt Montafon” restaurant in the house. Central location with a bus stop right outside, close to the lift. Wi-Fi, bed linen and towels and one parking space per apartment included, underground parking on request. Dogs welcome in selected apartments on request. Dorfstraße 184 e, 6793 Gaschurn.", "Hotelappartementen in traditionele chic midden in Gaschurn: individueel ingerichte vakantieappartementen met veel hout, fraaie tapijten, verzamelklokken en antiek – hotelservice naar wens, van de dagelijkse broodjesservice en de biologische ontbijtmand „Alla Mama“ voor je deur tot een tussentijdse schoonmaak. Kleine maar fijne wellnessruimte met Finse sauna, aromastoombad en massages, plus het restaurant „Alt Montafon“ in het huis. Centrale ligging met bushalte voor de deur, dicht bij de lift. Wifi, beddengoed en handdoeken en één parkeerplaats per appartement inbegrepen, parkeergarage op aanvraag. Honden welkom in bepaalde appartementen op aanvraag. Dorfstraße 184 e, 6793 Gaschurn."],
  "Die kleine Konditorei, die von Do–So auch ein feines Kaffee mit hausgemachten Leckereien beheimatet.": ["The small patisserie that, from Thursday to Sunday, is also home to a fine café with homemade treats.", "De kleine banketbakkerij die van donderdag t/m zondag ook een fijn café met huisgemaakte lekkernijen huisvest."],
  "Das Tagescafé des ehemaligen legendären Brunellawirtes Frank.": ["The day café of Frank, the legendary former landlord of the Brunella.", "Het dagcafé van Frank, de legendarische voormalige waard van de Brunella."],
  "Unsere legendäre Pizzeria mitten im Dorf.": ["Our legendary pizzeria in the heart of the village.", "Onze legendarische pizzeria midden in het dorp."],
  "Pizza und italienische Spezialitäten in Partenen – von Margherita bis Prosciutto e Rucola, dazu Pasta und Salate. Mit Terrasse, Parkplatz und Takeaway.": ["Pizza and Italian specialities in Partenen – from Margherita to Prosciutto e Rucola, plus pasta and salads. With terrace, parking and takeaway.", "Pizza en Italiaanse specialiteiten in Partenen – van Margherita tot Prosciutto e Rucola, plus pasta en salades. Met terras, parkeerplaats en afhaal."],
  "Veranstaltungen, Feste und Highlights während deinem Aufenthalt. Du veranstaltest selbst etwas? Reiche dein Event unten ein – nach kurzer Prüfung erscheint es hier.": ["Events, festivals and highlights during your stay. Organising something yourself? Submit your event below – after a short review it will appear here.", "Evenementen, feesten en hoogtepunten tijdens je verblijf. Organiseer je zelf iets? Dien je evenement hieronder in – na een korte controle verschijnt het hier."],
  "100 Jahre Bürgermusik Gaschurn-Partenen mit 3-tägigem Zeltfest u. v. m.": ["100 years of the Bürgermusik Gaschurn-Partenen brass band with a 3-day marquee festival and much more.", "100 jaar Bürgermusik Gaschurn-Partenen met een driedaags tentfeest en nog veel meer."],
  "Erstes Elferturnier zum 50 Jahre Jubiläum des SV Gaschurn": ["First penalty shoot-out tournament for the 50th anniversary of SV Gaschurn", "Eerste strafschoppentoernooi ter ere van het 50-jarig jubileum van SV Gaschurn"],
  "Allgemeine Geschäftsbedingungen (AGB)": ["General Terms and Conditions", "Algemene voorwaarden"],
  "Betreiber ist Simon Leonhard Felder – FS Creative, Dorfstraße 3, 6793 Gaschurn („VALUERO\"). VALUERO betreibt eine Buchungs- und Werbeplattform. Der Beherbergungs- bzw. Mietvertrag kommt ausschließlich zwischen dem Gast und der jeweiligen Unterkunft zustande; VALUERO tritt als Vermittler auf und wird nicht selbst Vertragspartei, sofern nicht ausdrücklich anders angegeben.": ["The operator is Simon Leonhard Felder – FS Creative, Dorfstraße 3, 6793 Gaschurn (“VALUERO”). VALUERO operates a booking and advertising platform. The accommodation or rental contract is concluded exclusively between the guest and the respective accommodation; VALUERO acts as an intermediary and does not itself become a contracting party unless expressly stated otherwise.", "Exploitant is Simon Leonhard Felder – FS Creative, Dorfstraße 3, 6793 Gaschurn („VALUERO“). VALUERO exploiteert een boekings- en reclameplatform. De logies- of huurovereenkomst komt uitsluitend tot stand tussen de gast en de betreffende accommodatie; VALUERO treedt op als bemiddelaar en wordt zelf geen contractpartij, tenzij uitdrukkelijk anders vermeld."],
  "Die Darstellung der Unterkünfte ist kein bindendes Angebot. Mit Absenden der Buchung gibt der Gast ein verbindliches Angebot ab; der Vertrag kommt mit der Bestätigung (E-Mail bzw. Anzeige der Buchungsnummer) zustande. Maßgeblich ist der bei der Buchung angezeigte Gesamtpreis.": ["The presentation of the accommodations is not a binding offer. By submitting the booking, the guest makes a binding offer; the contract is concluded upon confirmation (e-mail or display of the booking number). The total price shown at the time of booking is decisive.", "De weergave van de accommodaties is geen bindend aanbod. Met het verzenden van de boeking doet de gast een bindend aanbod; de overeenkomst komt tot stand met de bevestiging (e-mail of weergave van het boekingsnummer). Bepalend is de bij de boeking getoonde totaalprijs."],
  "Sofern nicht anders angegeben, gelten die Preise für die gesamte Unterkunft und den gewählten Zeitraum. Kindertarife, Kurzaufenthalts-/Saisonzuschläge sowie eine etwaige Gästetaxe/Kurtaxe werden im Buchungsablauf ausgewiesen; die Gästetaxe ist je nach Unterkunft ggf. vor Ort zu entrichten.": ["Unless stated otherwise, prices apply to the entire accommodation and the selected period. Child rates, short-stay/seasonal surcharges and any guest or tourist tax are shown during the booking process; depending on the accommodation, the guest tax may have to be paid on site.", "Tenzij anders vermeld, gelden de prijzen voor de gehele accommodatie en de gekozen periode. Kindertarieven, toeslagen voor kort verblijf of seizoen en een eventuele toeristenbelasting worden tijdens het boekingsproces weergegeven; de toeristenbelasting moet afhankelijk van de accommodatie eventueel ter plaatse worden betaald."],
  "Die Zahlungsmodalitäten (An-/Restzahlung, Überweisung oder Zahlung vor Ort) richten sich nach den Vorgaben der jeweiligen Unterkunft und werden im Buchungsablauf bzw. in der Bestätigung mitgeteilt.": ["Payment terms (deposit/balance, bank transfer or payment on site) are determined by the respective accommodation and are communicated during the booking process or in the confirmation.", "De betalingsvoorwaarden (aanbetaling/restbetaling, overschrijving of betaling ter plaatse) worden bepaald door de betreffende accommodatie en tijdens het boekingsproces of in de bevestiging meegedeeld."],
  "An-/Abreisezeiten, ein etwaiger fixer Anreisetag (z. B. Samstag) und Mindestaufenthalt (z. B. 7 Nächte in der Hauptsaison) werden bei der jeweiligen Unterkunft angezeigt und sind einzuhalten.": ["Arrival/departure times, any fixed arrival day (e.g. Saturday) and minimum stay (e.g. 7 nights in high season) are shown for each accommodation and must be observed.", "Aankomst- en vertrektijden, een eventuele vaste aankomstdag (bijv. zaterdag) en minimale verblijfsduur (bijv. 7 nachten in het hoogseizoen) worden bij de betreffende accommodatie vermeld en moeten worden nageleefd."],
  "6. Stornierung & Rücktritt": ["6. Cancellation & withdrawal", "6. Annulering & herroeping"],
  "Es gelten die Stornobedingungen der jeweiligen Unterkunft. Wir empfehlen eine Reiserücktrittsversicherung. Ein gesetzliches Rücktrittsrecht besteht bei Beherbergungsverträgen mit festem Termin gemäß § 18 Abs. 1 Z 10 FAGG grundsätzlich nicht.": ["The cancellation conditions of the respective accommodation apply. We recommend travel cancellation insurance. A statutory right of withdrawal generally does not exist for accommodation contracts with a fixed date pursuant to § 18 (1) no. 10 FAGG.", "De annuleringsvoorwaarden van de betreffende accommodatie zijn van toepassing. Wij raden een annuleringsverzekering aan. Een wettelijk herroepingsrecht bestaat bij logiesovereenkomsten met een vaste datum op grond van § 18 lid 1 punt 10 FAGG in principe niet."],
  "Die Unterkunft ist pfleglich zu behandeln; die vereinbarte Personenzahl darf nicht überschritten werden. Hausordnungen sind einzuhalten.": ["The accommodation must be treated with care; the agreed number of guests must not be exceeded. House rules must be observed.", "De accommodatie moet zorgvuldig worden behandeld; het overeengekomen aantal personen mag niet worden overschreden. Huisregels moeten worden nageleefd."],
  "VALUERO haftet als Vermittler nur für die korrekte Weiterleitung der Buchungsdaten, nicht für die Leistungserbringung. Für die Beherbergungsleistung haftet die jeweilige Unterkunft. Für Inhalte verlinkter Drittseiten wird keine Haftung übernommen.": ["As an intermediary, VALUERO is only liable for the correct forwarding of booking data, not for the provision of services. The respective accommodation is liable for the accommodation service. No liability is accepted for the content of linked third-party sites.", "Als bemiddelaar is VALUERO alleen aansprakelijk voor het correct doorgeven van de boekingsgegevens, niet voor de dienstverlening. Voor de logiesdienst is de betreffende accommodatie aansprakelijk. Voor de inhoud van gelinkte sites van derden wordt geen aansprakelijkheid aanvaard."],
  "Es gilt österreichisches Recht unter Ausschluss des UN-Kaufrechts. Unwirksame Bestimmungen berühren die Wirksamkeit der übrigen nicht. Online-Streitbeilegung: https://ec.europa.eu/consumers/odr.": ["Austrian law applies, excluding the UN Convention on Contracts for the International Sale of Goods. Invalid provisions do not affect the validity of the remaining ones. Online dispute resolution: https://ec.europa.eu/consumers/odr.", "Het Oostenrijkse recht is van toepassing, met uitsluiting van het Weens Koopverdrag. Ongeldige bepalingen laten de geldigheid van de overige onverlet. Onlinegeschillenbeslechting: https://ec.europa.eu/consumers/odr."],
  "Der Schutz Ihrer personenbezogenen Daten ist uns wichtig. Nachfolgend informieren wir Sie gemäß DSGVO darüber, welche Daten wir verarbeiten, zu welchem Zweck und auf welcher Rechtsgrundlage.": ["The protection of your personal data is important to us. Below we inform you, in accordance with the GDPR, which data we process, for what purpose and on what legal basis.", "De bescherming van uw persoonsgegevens is belangrijk voor ons. Hieronder informeren wij u conform de AVG over welke gegevens wij verwerken, met welk doel en op welke rechtsgrond."],
  "Simon Leonhard Felder – FS Creative, Dorfstraße 3, 6793 Gaschurn, Österreich. E-Mail:": ["Simon Leonhard Felder – FS Creative, Dorfstraße 3, 6793 Gaschurn, Austria. E-mail:", "Simon Leonhard Felder – FS Creative, Dorfstraße 3, 6793 Gaschurn, Oostenrijk. E-mail:"],
  "2. Keine Drittanbieter beim Seitenaufruf": ["2. No third parties when you visit the site", "2. Geen derde partijen bij het bezoeken van de site"],
  "Beim bloßen Besuch unserer Website werden": ["When you merely visit our website,", "Bij een gewoon bezoek aan onze website worden"],
  "keine Daten an Dritte übertragen": ["no data is transferred to third parties", "geen gegevens aan derden doorgegeven"],
  "Wir binden": ["We use", "Wij gebruiken"],
  "keine Google Fonts": ["no Google Fonts", "geen Google Fonts"],
  "und keine externen Schrift-Dienste ein. Es werden ausschließlich auf Ihrem Gerät vorhandene Systemschriften verwendet – es entsteht keine Verbindung zu Google.": ["and no external font services. Only system fonts already on your device are used – no connection to Google is made.", "en geen externe lettertypediensten. Er worden uitsluitend systeemlettertypen gebruikt die al op uw apparaat aanwezig zijn – er ontstaat geen verbinding met Google."],
  "Fotos unserer Partnerbetriebe liegen teils auf externen Servern. Wir binden diese": ["Some photos of our partner businesses are stored on external servers. We", "Foto's van onze partnerbedrijven staan deels op externe servers. Wij"],
  "nicht direkt": ["do not embed them directly", "binden deze niet rechtstreeks in"],
  "ein, sondern laden sie über unseren eigenen Server und liefern sie von unserer Domain aus. Ihre IP-Adresse wird dabei": ["but load them via our own server and deliver them from our domain. Your IP address is", "maar laden ze via onze eigen server en leveren ze vanaf ons domein. Uw IP-adres wordt daarbij"],
  "nicht": ["not", "niet"],
  "an die Bild-Server (z. B. Wix, Unsplash) übermittelt.": ["transmitted to the image servers (e.g. Wix, Unsplash).", "aan de beeldservers (bijv. Wix, Unsplash) doorgegeven."],
  "Wir setzen keine Analyse-, Statistik-, Werbe- oder Social-Media-Dienste ein (kein Google Analytics, kein Facebook-Pixel, keine Werbenetzwerke). Es findet kein Profiling statt.": ["We do not use any analytics, statistics, advertising or social media services (no Google Analytics, no Facebook pixel, no ad networks). No profiling takes place.", "Wij gebruiken geen analyse-, statistiek-, reclame- of socialemediadiensten (geen Google Analytics, geen Facebook-pixel, geen advertentienetwerken). Er vindt geen profilering plaats."],
  "Technisch abgesichert wird dies zusätzlich durch eine Content-Security-Policy, die dem Browser das Laden von Drittinhalten untersagt.": ["This is additionally secured technically by a Content Security Policy that prohibits the browser from loading third-party content.", "Dit wordt technisch extra beveiligd door een Content Security Policy die de browser verbiedt inhoud van derden te laden."],
  "Wir verwenden": ["We use", "Wij gebruiken"],
  "ausschließlich technisch notwendige Cookies": ["only technically necessary cookies", "uitsluitend technisch noodzakelijke cookies"],
  ". Konkret wird ein Cookie nur gesetzt, wenn sich der Betreiber im geschützten Admin-Bereich anmeldet (Sitzungs-Cookie). Für normale Besucher werden": [". Specifically, a cookie is only set when the operator logs in to the protected admin area (session cookie). For normal visitors", ". Concreet wordt alleen een cookie geplaatst wanneer de beheerder zich aanmeldt in het beveiligde beheergedeelte (sessiecookie). Voor gewone bezoekers worden"],
  "keine Cookies": ["no cookies", "geen cookies"],
  "gesetzt. Beim ersten Besuch weisen wir Sie mit einem Hinweis-Banner darauf hin, dass diese Website ausschließlich technisch notwendige Cookies bzw. lokalen Speicher verwendet. Dass Sie den Hinweis bestätigt haben, wird im lokalen Speicher Ihres Browsers (Schlüssel „fs-consent“) für 12 Monate gespeichert; dies ist technisch notwendig (§ 165 Abs. 3 TKG 2021) und wird nicht an uns oder Dritte übertragen. Den Hinweis können Sie jederzeit über den Link „Cookie-Einstellungen“ am Ende jeder Seite erneut aufrufen.": ["are set. On your first visit, a notice banner informs you that this website only uses technically necessary cookies or local storage. The fact that you have acknowledged the notice is stored in your browser's local storage (key “fs-consent”) for 12 months; this is technically necessary (§ 165 (3) TKG 2021) and is not transmitted to us or third parties. You can open the notice again at any time via the “Cookie settings” link at the bottom of every page.", "geplaatst. Bij uw eerste bezoek wijzen wij u met een meldingsbanner erop dat deze website uitsluitend technisch noodzakelijke cookies of lokale opslag gebruikt. Dat u de melding hebt bevestigd, wordt 12 maanden in de lokale opslag van uw browser bewaard (sleutel „fs-consent“); dit is technisch noodzakelijk (§ 165 lid 3 TKG 2021) en wordt niet aan ons of derden doorgegeven. U kunt de melding op elk moment opnieuw openen via de link „Cookie-instellingen“ onderaan elke pagina."],
  "Beim Aufruf unserer Seiten verarbeitet unser Hosting-Provider technisch notwendige Zugriffsdaten: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, übertragene Datenmenge, Browsertyp/Betriebssystem und ggf. die Herkunftsseite. Zweck: Auslieferung der Website, Stabilität und Sicherheit (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). Diese Logs werden nicht mit anderen Daten zusammengeführt und nach kurzer Zeit automatisch gelöscht.": ["When you access our pages, our hosting provider processes technically necessary access data: IP address, date and time, page accessed, amount of data transferred, browser type/operating system and, where applicable, the referring page. Purpose: delivery of the website, stability and security (legitimate interest, Art. 6 (1) (f) GDPR). These logs are not combined with other data and are automatically deleted after a short time.", "Bij het oproepen van onze pagina's verwerkt onze hostingprovider technisch noodzakelijke toegangsgegevens: IP-adres, datum en tijd, opgevraagde pagina, overgedragen hoeveelheid gegevens, browsertype/besturingssysteem en eventueel de verwijzende pagina. Doel: levering van de website, stabiliteit en veiligheid (gerechtvaardigd belang, art. 6 lid 1 sub f AVG). Deze logs worden niet met andere gegevens samengevoegd en na korte tijd automatisch verwijderd."],
  "Anrede, Vor- und Nachname, E-Mail, Telefonnummer, An-/Abreisedatum, Anzahl und Alter der Reisenden, gewählte Unterkunft/Zimmer, Preis sowie freiwillige Anmerkungen.": ["Salutation, first and last name, e-mail, phone number, arrival/departure date, number and ages of travellers, selected accommodation/room, price and optional comments.", "Aanhef, voor- en achternaam, e-mail, telefoonnummer, aankomst-/vertrekdatum, aantal en leeftijd van de reizigers, gekozen accommodatie/kamer, prijs en vrijwillige opmerkingen."],
  "Anbahnung und Abwicklung des Beherbergungsvertrags (Art. 6 Abs. 1 lit. b DSGVO).": ["Initiation and performance of the accommodation contract (Art. 6 (1) (b) GDPR).", "Voorbereiding en uitvoering van de logiesovereenkomst (art. 6 lid 1 sub b AVG)."],
  "Empfänger:": ["Recipients:", "Ontvangers:"],
  "Die von Ihnen gewählte Unterkunft (eigenverantwortlich) sowie deren Buchungssystem. Je nach Unterkunft ist das der Channel-Manager": ["The accommodation you selected (as an independent controller) and its booking system. Depending on the accommodation, this is the channel manager", "De door u gekozen accommodatie (zelfstandig verantwoordelijk) en haar boekingssysteem. Afhankelijk van de accommodatie is dat de channelmanager"],
  "(Beds24.com Ltd., Vereinigtes Königreich – angemessenes Datenschutzniveau per Angemessenheitsbeschluss der EU-Kommission) oder das": ["(Beds24.com Ltd., United Kingdom – adequate level of data protection under an adequacy decision of the EU Commission) or the", "(Beds24.com Ltd., Verenigd Koninkrijk – passend beschermingsniveau op grond van een adequaatheidsbesluit van de Europese Commissie) of het"],
  "(z. B. Chalet Antonhaus, Alpinappart Wachter – beide in Österreich). Eine darüber hinausgehende Weitergabe erfolgt nicht; Ihre Daten werden nicht verkauft.": ["(e.g. Chalet Antonhaus, Alpinappart Wachter – both in Austria). No further disclosure takes place; your data is not sold.", "(bijv. Chalet Antonhaus, Alpinappart Wachter – beide in Oostenrijk). Verdere doorgifte vindt niet plaats; uw gegevens worden niet verkocht."],
  "Wenn Sie eine Veranstaltung einreichen, verarbeiten wir die Angaben zur Veranstaltung, hochgeladene Bilder und – sofern angegeben – Ihre E-Mail-Adresse für Rückfragen. Zweck: Prüfung und Veröffentlichung des Eintrags (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO). Zur Benachrichtigung über neue Einreichungen versenden wir eine E-Mail an unser eigenes Postfach; der E-Mail-Dienst (Google Workspace, Google Ireland Ltd.) ist dabei Auftragsverarbeiter. Bitte reichen Sie nur Bilder ein, an denen Sie die Rechte besitzen und auf denen keine Personen ohne deren Einwilligung erkennbar sind.": ["If you submit an event, we process the event details, uploaded images and – if provided – your e-mail address for queries. Purpose: review and publication of the entry (Art. 6 (1) (b) or (f) GDPR). To notify us of new submissions, we send an e-mail to our own mailbox; the e-mail service (Google Workspace, Google Ireland Ltd.) acts as processor. Please only submit images to which you hold the rights and on which no persons are recognisable without their consent.", "Als u een evenement indient, verwerken wij de gegevens van het evenement, geüploade afbeeldingen en – indien opgegeven – uw e-mailadres voor vragen. Doel: controle en publicatie van de vermelding (art. 6 lid 1 sub b resp. sub f AVG). Ter melding van nieuwe inzendingen sturen wij een e-mail naar onze eigen mailbox; de e-maildienst (Google Workspace, Google Ireland Ltd.) is daarbij verwerker. Dien alleen afbeeldingen in waarop u de rechten bezit en waarop geen personen zonder hun toestemming herkenbaar zijn."],
  "Die Website wird bei einem externen Hosting-Dienstleister betrieben, der in unserem Auftrag tätig ist (Auftragsverarbeiter nach Art. 28 DSGVO). Beim Aufruf der Website verarbeitet er die in Abschnitt 4 genannten technisch notwendigen Daten (Server-Logfiles), um die Website auszuliefern und abzusichern; die Auslieferung erfolgt ggf. über ein Content-Delivery-Netzwerk. Mit den eingesetzten Dienstleistern bestehen Auftragsverarbeitungsverträge nach Art. 28 DSGVO.": ["The website is operated by an external hosting service provider acting on our behalf (processor under Art. 28 GDPR). When the website is accessed, it processes the technically necessary data mentioned in section 4 (server log files) in order to deliver and secure the website; delivery may take place via a content delivery network. Data processing agreements under Art. 28 GDPR are in place with the service providers used.", "De website wordt beheerd door een externe hostingdienstverlener die in onze opdracht werkt (verwerker in de zin van art. 28 AVG). Bij het oproepen van de website verwerkt deze de in paragraaf 4 genoemde technisch noodzakelijke gegevens (serverlogbestanden) om de website te leveren en te beveiligen; de levering verloopt eventueel via een content delivery network. Met de ingeschakelde dienstverleners zijn verwerkersovereenkomsten conform art. 28 AVG gesloten."],
  "Unsere Seite enthält Links zu Websites von Partnerbetrieben und Werbepartnern (z. B. kochdu.at). Eine Datenübertragung an diese Anbieter findet erst statt, wenn Sie den Link aktiv anklicken. Für deren Inhalte und Datenverarbeitung sind ausschließlich die jeweiligen Anbieter verantwortlich.": ["Our site contains links to websites of partner businesses and advertising partners (e.g. kochdu.at). Data is only transferred to these providers when you actively click the link. The respective providers are solely responsible for their content and data processing.", "Onze site bevat links naar websites van partnerbedrijven en reclamepartners (bijv. kochdu.at). Gegevens worden pas aan deze aanbieders doorgegeven wanneer u actief op de link klikt. Voor hun inhoud en gegevensverwerking zijn uitsluitend de betreffende aanbieders verantwoordelijk."],
  "Buchungsdaten speichern wir für die Dauer der Vertragsabwicklung und anschließend im Rahmen der gesetzlichen Aufbewahrungsfristen (insb. 7 Jahre gemäß § 132 BAO). Einreichungen und Anfragen löschen wir, sobald sie nicht mehr benötigt werden. Server-Logs werden kurzfristig gelöscht.": ["We store booking data for the duration of the contract processing and thereafter within the statutory retention periods (in particular 7 years pursuant to § 132 BAO). We delete submissions and enquiries as soon as they are no longer needed. Server logs are deleted after a short time.", "Boekingsgegevens bewaren wij voor de duur van de contractafwikkeling en daarna binnen de wettelijke bewaartermijnen (met name 7 jaar conform § 132 BAO). Inzendingen en aanvragen verwijderen wij zodra ze niet meer nodig zijn. Serverlogs worden na korte tijd verwijderd."],
  "Sie haben das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie Widerspruch gegen Verarbeitungen auf Basis berechtigter Interessen (Art. 21). Zudem können Sie sich bei der Österreichischen Datenschutzbehörde (Barichgasse 40–42, 1030 Wien, www.dsb.gv.at) beschweren.": ["You have the right to access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and to object to processing based on legitimate interests (Art. 21). You can also lodge a complaint with the Austrian Data Protection Authority (Barichgasse 40–42, 1030 Vienna, www.dsb.gv.at).", "U hebt recht op inzage (art. 15), rectificatie (art. 16), wissing (art. 17), beperking van de verwerking (art. 18), overdraagbaarheid van gegevens (art. 20) en bezwaar tegen verwerking op basis van gerechtvaardigde belangen (art. 21). Daarnaast kunt u een klacht indienen bij de Oostenrijkse gegevensbeschermingsautoriteit (Barichgasse 40–42, 1030 Wenen, www.dsb.gv.at)."],
  "Die Übertragung erfolgt verschlüsselt über HTTPS/TLS. Wir treffen technische und organisatorische Maßnahmen gemäß Art. 32 DSGVO, um Ihre Daten zu schützen.": ["Data is transmitted in encrypted form via HTTPS/TLS. We take technical and organisational measures in accordance with Art. 32 GDPR to protect your data.", "De overdracht verloopt versleuteld via HTTPS/TLS. Wij nemen technische en organisatorische maatregelen conform art. 32 AVG om uw gegevens te beschermen."],
  "Für alle Datenschutzanfragen:": ["For all data protection enquiries:", "Voor alle vragen over gegevensbescherming:"],
  "Angaben gemäß §5 ECG, §25 MedienG und §14 UGB": ["Information pursuant to §5 ECG, §25 MedienG and §14 UGB", "Gegevens conform §5 ECG, §25 MedienG en §14 UGB"],
  "Valuero – Plattform für Ferienwohnungen im Montafon": ["Valuero – platform for holiday apartments in the Montafon", "Valuero – platform voor vakantieappartementen in het Montafon"],
  "Unternehmensgegenstand: Marketingagentur – gegenständlich Werbeplattform für Gastro und Unterkünfte im Montafon": ["Business purpose: marketing agency – specifically an advertising platform for restaurants and accommodation in the Montafon", "Bedrijfsdoel: marketingbureau – concreet een reclameplatform voor horeca en accommodaties in het Montafon"],
  "Dorfstraße 3, Gaschurn, Vorarlberg, Österreich": ["Dorfstraße 3, Gaschurn, Vorarlberg, Austria", "Dorfstraße 3, Gaschurn, Vorarlberg, Oostenrijk"],
  "Aufsichtsbehörde: Bezirkshauptmannschaft Bludenz": ["Supervisory authority: Bludenz District Authority (Bezirkshauptmannschaft Bludenz)", "Toezichthoudende autoriteit: Bezirkshauptmannschaft Bludenz"],
  "Mitgliedschaft: Mitglied der Wirtschaftskammer Vorarlberg": ["Membership: Member of the Vorarlberg Chamber of Commerce", "Lidmaatschap: lid van de Kamer van Koophandel Vorarlberg"],
  "Haftung für Inhalte": ["Liability for content", "Aansprakelijkheid voor inhoud"],
  "Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.": ["The content of our pages has been created with the utmost care. However, we cannot guarantee that the content is correct, complete or up to date.", "De inhoud van onze pagina's is met de grootst mogelijke zorg samengesteld. Voor de juistheid, volledigheid en actualiteit van de inhoud kunnen wij echter niet instaan."],
  "Fotos: Vallüla Titelbild by Robinhood50 / Wikimedia Commons – CC BY-SA 4.0. Bilder der Unterkünfte und Gastros: Genehmigungen der jeweiligen Inhaber, welche selbst für die Weitergabe verantwortlich sind. Restliche Bilder: FS Creative & Canva.": ["Photos: Vallüla cover image by Robinhood50 / Wikimedia Commons – CC BY-SA 4.0. Images of accommodations and restaurants: with the permission of the respective owners, who are themselves responsible for passing them on. Other images: FS Creative & Canva.", "Foto's: Vallüla-omslagfoto door Robinhood50 / Wikimedia Commons – CC BY-SA 4.0. Afbeeldingen van accommodaties en horeca: met toestemming van de betreffende eigenaren, die zelf verantwoordelijk zijn voor de doorgifte. Overige afbeeldingen: FS Creative & Canva."],
  "Haftung für Links": ["Liability for links", "Aansprakelijkheid voor links"],
  "Unsere Website enthält Links zu externen Websites Dritter. Auf deren Inhalte haben wir keinen Einfluss. Für diese fremden Inhalte wird keine Gewähr übernommen.": ["Our website contains links to external third-party websites. We have no influence on their content. No liability is accepted for this third-party content.", "Onze website bevat links naar externe websites van derden. Op de inhoud daarvan hebben wij geen invloed. Voor deze externe inhoud wordt geen aansprakelijkheid aanvaard."],
  "Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem österreichischen Urheberrecht.": ["The content and works created by the site operator on these pages are subject to Austrian copyright law.", "De door de sitebeheerder gemaakte inhoud en werken op deze pagina's vallen onder het Oostenrijkse auteursrecht."],
  "Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung bereit: https://ec.europa.eu/consumers/odr": ["The European Commission provides a platform for online dispute resolution: https://ec.europa.eu/consumers/odr", "De Europese Commissie biedt een platform voor onlinegeschillenbeslechting: https://ec.europa.eu/consumers/odr"],
  "Hinweis zum Einsatz von Künstlicher Intelligenz": ["Note on the use of artificial intelligence", "Opmerking over het gebruik van kunstmatige intelligentie"],
  "Bei der Erstellung und Pflege dieser Website werden KI-Systeme unterstützend eingesetzt, z. B. für Programmierung, Textentwürfe und die Übersetzungen ins Englische und Niederländische. Die Inhalte werden redaktionell geprüft. Verbindlich ist die deutsche Fassung. Auf VALUERO erfolgt keine automatisierte Entscheidungsfindung oder Profilbildung zu Lasten von Nutzern; Preise und Verfügbarkeiten stammen aus den Buchungssystemen der Unterkünfte.": ["AI systems are used to support the creation and maintenance of this website, e.g. for programming, text drafts and the translations into English and Dutch. The content is editorially reviewed. The German version is binding. VALUERO does not use automated decision-making or profiling to the detriment of users; prices and availability come from the accommodations' booking systems.", "Bij het maken en onderhouden van deze website worden AI-systemen ondersteunend ingezet, bijv. voor programmering, tekstontwerpen en de vertalingen naar het Engels en Nederlands. De inhoud wordt redactioneel gecontroleerd. De Duitse versie is bindend. Op VALUERO vindt geen geautomatiseerde besluitvorming of profilering ten nadele van gebruikers plaats; prijzen en beschikbaarheid komen uit de boekingssystemen van de accommodaties."],
  "Direkt bei Anna & Joel – ohne Buchungsgebühren": ["Directly with Anna & Joel – no booking fees", "Rechtstreeks bij Anna & Joel – zonder boekingskosten"],
  "Kompakt bis 5 oder großzügig bis 10 Personen": ["Compact for up to 5 or spacious for up to 10 people", "Compact tot 5 of ruim tot 10 personen"],
  "Gratis WLAN & Skiraum mit Schuhwärmer": ["Free Wi-Fi & ski room with boot warmers", "Gratis wifi & skiruimte met schoenenwarmer"],
  "Helle, liebevoll eingerichtete Ferienwohnung an der Sonnenseite von Gaschurn im Montafon – in einem blumengeschmückten Haus, rund 10 Gehminuten vom Ortszentrum.": ["Bright, lovingly furnished holiday apartment on the sunny side of Gaschurn in the Montafon – in a house decorated with flowers, about a 10-minute walk from the village centre.", "Licht, liefdevol ingericht vakantieappartement aan de zonzijde van Gaschurn in het Montafon – in een met bloemen versierd huis, ca. 10 minuten lopen van het dorpscentrum."],
  "Das Besondere: Per Schiebewand wird aus der kompakten Wohnung für bis zu 5 Personen im Handumdrehen ein großzügiges Appartement für bis zu 10 Personen. Auf 130 m² verteilen sich vier Schlafzimmer, eine gemütliche Küche mit Balkon sowie zwei Duschen und zwei getrennte WCs – so muss auch in großer Runde niemand warten.": ["The highlight: thanks to a sliding wall, the compact apartment for up to 5 people turns in no time into a spacious apartment for up to 10 people. The 130 m² comprise four bedrooms, a cosy kitchen with balcony, two showers and two separate toilets – so nobody has to wait, even in a large group.", "Het bijzondere: met een schuifwand verandert het compacte appartement voor maximaal 5 personen in een handomdraai in een ruim appartement voor maximaal 10 personen. Op 130 m² vind je vier slaapkamers, een gezellige keuken met balkon, twee douches en twee aparte toiletten – zodat ook in een grote groep niemand hoeft te wachten."],
  "Ausstattung: Geschirrspüler, Elektroherd mit Ceranfeld (4 Platten & Backrohr), Mikrowelle, Toaster, Wasserkocher, Kühlschrank mit Gefrierfach, Filterkaffeemaschine, reichlich Koch- und Essgeschirr, Sat-TV, gratis WLAN sowie ein Abstellraum für Ski, Schuhe (mit Schuhwärmer) und Rodel. Bett-, Hand-, Dusch- und Geschirrtücher sind inklusive.": ["Equipment: dishwasher, electric cooker with ceramic hob (4 rings & oven), microwave, toaster, kettle, fridge with freezer compartment, filter coffee machine, plenty of cookware and crockery, satellite TV, free Wi-Fi and a storage room for skis, boots (with boot warmers) and sledges. Bed linen, hand, shower and tea towels are included.", "Uitrusting: vaatwasser, elektrisch fornuis met keramische kookplaat (4 pitten & oven), magnetron, broodrooster, waterkoker, koelkast met vriesvak, filterkoffiezetapparaat, ruim voldoende kook- en eetgerei, satelliet-tv, gratis wifi en een bergruimte voor ski's, schoenen (met schoenenwarmer) en sleeën. Bedlinnen, hand-, douche- en theedoeken zijn inbegrepen."],
  "Lage: 2 Minuten zur Skibushaltestelle – der Bus bringt euch gratis zur Talstation der Silvretta Montafon (ca. 15 Min.). Lebensmittelgeschäft, Dorfplatz, Cafés und Restaurants sind zu Fuß erreichbar.": ["Location: 2 minutes to the ski bus stop – the bus takes you free of charge to the valley station of Silvretta Montafon (approx. 15 min). Grocery store, village square, cafés and restaurants are within walking distance.", "Ligging: 2 minuten naar de skibushalte – de bus brengt je gratis naar het dalstation van Silvretta Montafon (ca. 15 min.). Supermarkt, dorpsplein, cafés en restaurants zijn te voet bereikbaar."],
  "Anreise samstags, Mindestaufenthalt 7 Nächte (Mai–November 14 Nächte). Haustiere sind leider nicht möglich. Optional: frische Brötchen am Morgen von „Pferd auf Wolke“ (separat buchbar).": ["Arrival on Saturdays, minimum stay 7 nights (May–November 14 nights). Unfortunately pets are not allowed. Optional: fresh bread rolls in the morning from “Pferd auf Wolke” (bookable separately).", "Aankomst op zaterdag, minimaal verblijf 7 nachten (mei–november 14 nachten). Huisdieren zijn helaas niet toegestaan. Optioneel: verse broodjes in de ochtend van „Pferd auf Wolke“ (apart te boeken)."],
  "Stornierung durch den Gast (berechnet vom Gesamtpreis): bis 90 Tage vor Anreise kostenfrei · bis 30 Tage vor Anreise 40 % · bis 7 Tage vor Anreise 70 % · danach bzw. bei Nichtanreise 100 %. Stornogebühren entfallen, wenn die Wohnung für den stornierten Zeitraum anderweitig vermietet werden kann. Wir empfehlen eine Reiserücktrittsversicherung.": ["Cancellation by the guest (calculated on the total price): free of charge up to 90 days before arrival · up to 30 days before arrival 40% · up to 7 days before arrival 70% · thereafter or in case of no-show 100%. Cancellation fees do not apply if the apartment can be let to someone else for the cancelled period. We recommend travel cancellation insurance.", "Annulering door de gast (berekend over de totaalprijs): tot 90 dagen voor aankomst kosteloos · tot 30 dagen voor aankomst 40% · tot 7 dagen voor aankomst 70% · daarna of bij niet-verschijnen 100%. Er zijn geen annuleringskosten als het appartement voor de geannuleerde periode aan anderen kan worden verhuurd. Wij raden een annuleringsverzekering aan."],
  "ab": ["from", "vanaf"],
  "Verfügbarkeit & Buchung": ["Availability & booking", "Beschikbaarheid & boeken"],
  "4 Chalet-Appartements für Paare, Familien und Gruppen": ["4 chalet apartments for couples, families and groups", "4 chalet-appartementen voor stellen, gezinnen en groepen"],
  "Großer Garten mit Fass-Sauna, Badefass, Grillhütte & Spielplatz": ["Large garden with barrel sauna, hot tub, barbecue hut & playground", "Grote tuin met tonsauna, hottub, barbecuehut & speeltuin"],
  "Frühstückskorb oder Brötchenservice an die Wohnungstür": ["Breakfast basket or bread roll service to your door", "Ontbijtmand of broodjesservice aan de deur"],
  "Beheiztes Skidepot direkt bei der Versettlabahn": ["Heated ski depot right at the Versettla lift", "Verwarmd skidepot direct bij de Versettlabahn"],
  "Erleben Sie erholsame Urlaubstage in den Antonhaus Chalets im Montafon. Moderne Chalet-Appartements verbinden Wohnkomfort mit alpinem Luxus-Charme – der ideale Rückzugsort für Familien, Paare und Gruppen in Gaschurn.": ["Enjoy relaxing holidays in the Antonhaus Chalets in the Montafon. Modern chalet apartments combine living comfort with alpine luxury charm – the ideal retreat for families, couples and groups in Gaschurn.", "Beleef ontspannen vakantiedagen in de Antonhaus Chalets in het Montafon. Moderne chalet-appartementen combineren wooncomfort met alpiene luxe-charme – de ideale uitvalsbasis voor gezinnen, stellen en groepen in Gaschurn."],
  "Sollten Sie Ihren Urlaub nicht antreten können und wir bei rechtzeitiger Absage das Apartment anderweitig vermieten können, entstehen für Sie keine Stornokosten. Sofern dies nicht der Fall ist, gelten die folgenden Stornobedingungen: Bei Stornierung bis 1 Monat vor Ankunft werden 40 % des Gesamtpreises, bis 1 Woche vor Anreise 70 % des Gesamtpreises, in der letzten Woche vor Anreise 90 % des Gesamtpreises in Rechnung gestellt. Erfolgt die Stornierung erst am Anreisetag, wird der gesamte Betrag verrechnet. Das Widerrufsrecht nach § 18 Abs. 1 Z. 10 FAGG kommt nicht zur Anwendung. Für alle weiteren Details betr. Buchungen und Reservierungen gelten die Österreichischen Hotelvertragsbedingungen des Fachverbandes der Beherbergungsbetriebe vom 15.11.2006 als vereinbart. Gerichtsstand: Hallein. Eine Reiserücktrittsversicherung schützt Sie vor Stornogebühren.": ["If you are unable to start your holiday and we can let the apartment to someone else following timely cancellation, you will incur no cancellation costs. If this is not the case, the following cancellation conditions apply: for cancellations up to 1 month before arrival, 40% of the total price is charged; up to 1 week before arrival, 70% of the total price; in the last week before arrival, 90% of the total price. If the cancellation is made only on the day of arrival, the full amount is charged. The right of withdrawal under § 18 (1) no. 10 FAGG does not apply. For all further details regarding bookings and reservations, the Austrian Hotel Contract Conditions of the Association of Accommodation Businesses of 15.11.2006 are deemed agreed. Place of jurisdiction: Hallein. Travel cancellation insurance protects you against cancellation fees.", "Als u uw vakantie niet kunt aanvangen en wij het appartement bij tijdige annulering aan anderen kunnen verhuren, ontstaan voor u geen annuleringskosten. Is dat niet het geval, dan gelden de volgende annuleringsvoorwaarden: bij annulering tot 1 maand voor aankomst wordt 40% van de totaalprijs in rekening gebracht, tot 1 week voor aankomst 70% en in de laatste week voor aankomst 90%. Vindt de annulering pas op de dag van aankomst plaats, dan wordt het volledige bedrag berekend. Het herroepingsrecht op grond van § 18 lid 1 punt 10 FAGG is niet van toepassing. Voor alle verdere details over boekingen en reserveringen gelden de Oostenrijkse Hotelovereenkomstvoorwaarden van de vakvereniging van logiesbedrijven van 15-11-2006 als overeengekomen. Bevoegde rechtbank: Hallein. Een annuleringsverzekering beschermt u tegen annuleringskosten."],
  "Fotos der Unterkünfte und Gastronomiebetriebe: von den jeweiligen Inhabern bereitgestellt bzw. von deren Websites (Nutzung mit Genehmigung; die Inhaber sind für die Weitergabe verantwortlich). Stimmungs- und Themenbilder (Berge, Café, Veranstaltungen u. a.): Unsplash (unsplash.com), kostenlos und kommerziell nutzbar gemäß Unsplash-Lizenz. Vallüla-Titelbild: Robinhood50 / Wikimedia Commons, CC BY-SA 4.0. Pizza-Symbolbild (Pizzeria da Pietro): Unsplash (unsplash.com), Unsplash-Lizenz. Restliche Grafiken: FS Creative & Canva.": ["Photos of accommodations and restaurants: provided by the respective owners or taken from their websites (used with permission; the owners are responsible for passing them on). Mood and theme images (mountains, café, events, etc.): Unsplash (unsplash.com), free to use commercially under the Unsplash licence. Vallüla cover image: Robinhood50 / Wikimedia Commons, CC BY-SA 4.0. Pizza image (Pizzeria da Pietro): Unsplash (unsplash.com), Unsplash licence. Other graphics: FS Creative & Canva.", "Foto's van accommodaties en horecabedrijven: door de betreffende eigenaren beschikbaar gesteld of van hun websites (gebruik met toestemming; de eigenaren zijn verantwoordelijk voor de doorgifte). Sfeer- en themabeelden (bergen, café, evenementen e.d.): Unsplash (unsplash.com), gratis en commercieel bruikbaar volgens de Unsplash-licentie. Vallüla-omslagfoto: Robinhood50 / Wikimedia Commons, CC BY-SA 4.0. Pizzafoto (Pizzeria da Pietro): Unsplash (unsplash.com), Unsplash-licentie. Overige afbeeldingen: FS Creative & Canva."],
  "Klassisch österreichische Küche.": ["Classic Austrian cuisine.", "Klassieke Oostenrijkse keuken."],
};

/* Substring replacements for text that is composed from CMS values + fixed words. */
const PARTS = [
  ["Urlaub im Montafon", "Holidays in the Montafon", "Vakantie in het Montafon"],
  [" im Hochmontafon.", ", Hochmontafon.", ", Hochmontafon."],
  ["Unterkünfte · ", "Accommodations · ", "Accommodaties · "],
  ["Urlaub · ", "Holidays · ", "Vakantie · "],
  ["Gastronomie · ", "Dining · ", "Eten & drinken · "],
  [" – Details ansehen", " – view details", " – details bekijken"],
  [" | Veranstaltung Montafon | VALUERO", " | Event Montafon | VALUERO", " | Evenement Montafon | VALUERO"],
  ["Mehrere Bilder möglich – werden im Detailfenster durchgeschaltet. Erstes Bild = Titelbild. Alternativ an", "Several images possible – they are shown one after another in the detail window. First image = cover image. Alternatively send them to", "Meerdere afbeeldingen mogelijk – ze worden in het detailvenster doorgebladerd. Eerste afbeelding = omslagafbeelding. Of stuur ze naar"],
  [" senden.", ".", "."],
];

/* Regex rules for strings with numbers. */
const RULES = [
  [/^(\d+) J\.$/, ["$1 yrs", "$1 jr."]],
  [/^· bis (\d+) Gäste$/, ["· up to $1 guests", "· max. $1 gasten"]],
  [/^Bild (\d+)$/, ["Image $1", "Afbeelding $1"]],
  [/^bis (\d+) Gäste$/, ["up to $1 guests", "max. $1 gasten"]],
  [/^bis (\d+) Personen$/, ["up to $1 people", "max. $1 personen"]],
  [/^Alle (\d+) Fotos$/, ["All $1 photos", "Alle $1 foto's"]],
  [/^Foto (\d+) von (\d+) vergrößern$/, ["Enlarge photo $1 of $2", "Foto $1 van $2 vergroten"]],
  [/^(.+) – Foto (\d+)$/, ["$1 – photo $2", "$1 – foto $2"]],
  [/^bis (\d{1,2}:\d{2}) Uhr$/, ["until $1", "tot $1 uur"]],
  [/^Appartement (.+)$/, ["Apartment $1", "Appartement $1"]],
];

/* ------------------------------------------------------------------ */
/* Strings used by the inline browser scripts (window.T)               */
/* ------------------------------------------------------------------ */
const JS = {
  "Wir prüfen Live-Verfügbarkeit und Preise": ["We are checking live availability and prices", "We controleren live beschikbaarheid en prijzen"],
  "Wir vergleichen die besten Angebote im Montafon": ["We are comparing the best offers in the Montafon", "We vergelijken de beste aanbiedingen in het Montafon"],
  "Wir holen die tagesaktuellen Preise": ["We are fetching today's prices", "We halen de actuele prijzen op"],
  "Kurzweil für die Wartezeit: tippe die Berge": ["A little fun while you wait: tap the mountains", "Tijdverdrijf tijdens het wachten: tik op de bergen"],
  "Einen Moment …": ["One moment …", "Een ogenblik …"],
  "Fehler beim Laden. Bitte erneut versuchen.": ["Error while loading. Please try again.", "Fout bij het laden. Probeer het opnieuw."],
  "{n} Unterkunft": ["{n} accommodation", "{n} accommodatie"],
  "{n} Unterkünfte": ["{n} accommodations", "{n} accommodaties"],
  "{n} Nächte": ["{n} nights", "{n} nachten"],
  "Keine Unterkünfte für diese Auswahl.": ["No accommodations for this selection.", "Geen accommodaties voor deze selectie."],
  "Keine Unterkunft passt exakt zu deinen Filtern – sieh dir die Vorschläge unten an.": ["No accommodation matches your filters exactly – have a look at the suggestions below.", "Geen enkele accommodatie past precies bij je filters – bekijk de suggesties hieronder."],
  "Passt nicht exakt zu deinen Filtern – aber einen Blick wert": ["Not an exact match for your filters – but worth a look", "Past niet precies bij je filters – maar wel een blik waard"],
  "Diese Unterkünfte fallen knapp aus deiner Auswahl. Vielleicht trotzdem das Richtige?": ["These accommodations just miss your selection. Maybe still the right one?", "Deze accommodaties vallen net buiten je selectie. Misschien toch de juiste?"],
  "{n} Zimmer": ["{n} rooms", "{n} kamers"],
  "außerhalb der Filter": ["outside your filters", "buiten je filters"],
  "Details & Bilder ansehen": ["View details & photos", "Details & foto's bekijken"],
  "Zur Website": ["To the website", "Naar de website"],
  "Auf Anfrage": ["On request", "Op aanvraag"],
  "Preise siehe Website": ["See website for prices", "Zie website voor prijzen"],
  "Termine wählen für Live-Preis": ["Choose dates for a live price", "Kies data voor een actuele prijs"],
  "Verfügbarkeit": ["Availability", "Beschikbaarheid"],
  "Preis derzeit nicht verfügbar": ["Price currently unavailable", "Prijs momenteel niet beschikbaar"],
  "Für diese Daten belegt": ["Booked for these dates", "Bezet voor deze data"],
  "Andere Daten": ["Other dates", "Andere data"],
  "ab {p} / Nacht": ["from {p} / night", "vanaf {p} / nacht"],
  "{p} gesamt · {n} Nächte": ["{p} total · {n} nights", "{p} totaal · {n} nachten"],
  "bis {p} / Nacht": ["up to {p} / night", "tot {p} / nacht"],
  "Jetzt buchen": ["Book now", "Nu boeken"],
  "m²": ["m²", "m²"],
  "{n} Schlafzi.": ["{n} bedrooms", "{n} slaapkamers"],
  "{n} Bäder": ["{n} bathrooms", "{n} badkamers"],
  "bis {n} Gäste": ["up to {n} guests", "max. {n} gasten"],
  "An-/Abreise": ["Check-in / check-out", "Aankomst / vertrek"],
  "Nächte": ["Nights", "Nachten"],
  "Gäste": ["Guests", "Gasten"],
  "{n} Erw.": ["{n} adults", "{n} volw."],
  "{n} Kind(er)": ["{n} child(ren)", "{n} kind(eren)"],
  "Zimmer": ["Room", "Kamer"],
  "Unterkunft": ["Accommodation", "Accommodatie"],
  "Endreinigung / Gebühren": ["Final cleaning / fees", "Eindschoonmaak / kosten"],
  "Gesamt": ["Total", "Totaal"],
  "gesamt": ["total", "totaal"],
  "Bitte zuerst An- und Abreise wählen.": ["Please choose check-in and check-out dates first.", "Kies eerst een aankomst- en vertrekdatum."],
  "Für diese Daten leider nicht verfügbar.": ["Unfortunately not available for these dates.", "Helaas niet beschikbaar voor deze data."],
  "Zimmer wählen": ["Choose a room", "Kies een kamer"],
  "Bitte Vorname, Nachname und E-Mail ausfüllen.": ["Please fill in first name, last name and email.", "Vul voornaam, achternaam en e-mail in."],
  "Bitte AGB & Datenschutz akzeptieren.": ["Please accept the Terms & Conditions and privacy policy.", "Accepteer de algemene voorwaarden en het privacybeleid."],
  "Wird gebucht…": ["Booking…", "Wordt geboekt…"],
  "Jetzt verbindlich buchen": ["Book now (binding)", "Nu bindend boeken"],
  "Buchung bestätigt!": ["Booking confirmed!", "Boeking bevestigd!"],
  "Buchungsnummer:": ["Booking number:", "Boekingsnummer:"],
  "Du erhältst in Kürze eine Bestätigung per E-Mail.": ["You will shortly receive a confirmation by email.", "Je ontvangt binnenkort een bevestiging per e-mail."],
  "(Demo-Modus – keine echte Buchung erstellt)": ["(Demo mode – no real booking created)", "(Demomodus – geen echte boeking aangemaakt)"],
  "Buchung fehlgeschlagen.": ["Booking failed.", "Boeking mislukt."],
  "Netzwerkfehler. Bitte erneut versuchen.": ["Network error. Please try again.", "Netwerkfout. Probeer het opnieuw."],
  "Verfügbare Zimmer": ["Available rooms", "Beschikbare kamers"],
  "Für diese Daten leider nicht verfügbar – bitte andere Daten wählen.": ["Unfortunately not available for these dates – please choose other dates.", "Helaas niet beschikbaar voor deze data – kies andere data."],
  "Wähle oben Anreise & Abreise für Live-Preise.": ["Choose check-in & check-out above for live prices.", "Kies hierboven aankomst & vertrek voor actuele prijzen."],
  "Preise & Buchung direkt über die Website der Unterkunft.": ["Prices & booking directly via the accommodation's website.", "Prijzen & boeken direct via de website van de accommodatie."],
  "Zur Veranstaltung": ["To the event", "Naar het evenement"],
  Veranstalter: ["Organiser", "Organisator"],
  Verein: ["Club", "Vereniging"],
  "Titel": ["Cover", "Omslag"],
  "Bild entfernen": ["Remove image", "Afbeelding verwijderen"],
  // Rückmeldungen beim Einreichen einer Veranstaltung (spamschutz.js)
  "Wird gesendet …": ["Sending …", "Wordt verzonden …"],
  "Das hat leider nicht geklappt. Bitte versuche es noch einmal.": ["Sorry, that didn't work. Please try again.", "Dat is helaas niet gelukt. Probeer het nog eens."],
  "Bitte lade die Seite neu und sende das Formular noch einmal ab.": ["Please reload the page and submit the form again.", "Laad de pagina opnieuw en verstuur het formulier nog eens."],
  "Zu viele Versuche – bitte probiere es in einer Stunde noch einmal.": ["Too many attempts – please try again in an hour.", "Te veel pogingen – probeer het over een uur nog eens."],
  "Bitte nur normalen Text eingeben, ohne Sonderzeichen wie < oder {.": ["Please enter plain text only, without special characters such as < or {.", "Voer alleen gewone tekst in, zonder speciale tekens zoals < of {."],
  "Bitte gib den vollständigen Namen der Veranstaltung an.": ["Please enter the full name of the event.", "Vul de volledige naam van het evenement in."],
  "Bitte beschreibe die Veranstaltung in ein, zwei Sätzen.": ["Please describe the event in a sentence or two.", "Beschrijf het evenement in een paar zinnen."],
  "Bitte gib den Veranstaltungsort an.": ["Please enter the venue.", "Vul de locatie van het evenement in."],
  "Bitte gib die Art der Veranstaltung an.": ["Please enter the type of event.", "Vul het soort evenement in."],
  "Bitte gib ein gültiges Datum an.": ["Please enter a valid date.", "Vul een geldige datum in."],
  "Bitte prüfe das Datum – die Veranstaltung muss in der Zukunft liegen.": ["Please check the date – the event must be in the future.", "Controleer de datum – het evenement moet in de toekomst liggen."],
  "Bitte prüfe deine E-Mail-Adresse.": ["Please check your email address.", "Controleer je e-mailadres."],
  "Bitte höchstens zwei Links in der Beschreibung verwenden.": ["Please use no more than two links in the description.", "Gebruik maximaal twee links in de beschrijving."],
  "Diese Veranstaltung wurde schon eingereicht. Danke!": ["This event has already been submitted. Thank you!", "Dit evenement is al ingediend. Bedankt!"],
  "J.": ["yrs", "jr."],
  // rotating food words on the Gastronomie banner
  "Pizza": ["Pizza", "Pizza"],
  "Burger": ["Burger", "Burger"],
  "Döner": ["Kebab", "Döner"],
  "Sushi": ["Sushi", "Sushi"],
  "Pasta": ["Pasta", "Pasta"],
  "Griechisch": ["Greek", "Grieks"],
  // ---- Unterkunftssuche neu (booking-ui.js) ----
  "Anreise: {d}": ["Arrival: {d}", "Aankomst: {d}"],
  "mind. {n} Nächte": ["min. {n} nights", "min. {n} nachten"],
  "Hier gilt: {r}.": ["House rules: {r}.", "Hier geldt: {r}."],
  "Außerdem ist der Zeitraum teilweise belegt.": ["The period is also partly booked.", "Bovendien is de periode deels bezet."],
  "Für deine Daten leider schon belegt.": ["Unfortunately already booked for your dates.", "Helaas al bezet voor jouw data."],
  "Schließen": ["Close", "Sluiten"],
  "Wähle dein Anreisedatum.": ["Choose your arrival date.", "Kies je aankomstdatum."],
  "Wähle dein Abreisedatum.": ["Choose your departure date.", "Kies je vertrekdatum."],
  "nicht wählbare Tage sind ausgegraut.": ["days that can't be selected are greyed out.", "niet-kiesbare dagen zijn grijs."],
  "Vorheriger Monat": ["Previous month", "Vorige maand"],
  "Nächster Monat": ["Next month", "Volgende maand"],
  "frei": ["available", "vrij"],
  "An-/Abreisetag": ["arrival/departure day", "aankomst-/vertrekdag"],
  "Ab dieser Nacht belegt – Abreise möglich": ["Booked from this night – departure possible", "Bezet vanaf deze nacht – vertrek mogelijk"],
  "Bis hier belegt – Anreise möglich": ["Booked until today – arrival possible", "Bezet tot vandaag – aankomst mogelijk"],
  "belegt": ["booked", "bezet"],
  "grau: keine Anreise möglich": ["grey: no arrival possible", "grijs: geen aankomst mogelijk"],
  "Reisedaten wählen": ["Choose dates", "Reisdata kiezen"],
  "Löschen": ["Clear", "Wissen"],
  "Übernehmen": ["Apply", "Toepassen"],
  "Wer reist mit?": ["Who's travelling?", "Wie reist er mee?"],
  "max. {n} Gäste": ["max. {n} guests", "max. {n} gasten"],
  "weniger": ["fewer", "minder"],
  "mehr": ["more", "meer"],
  "Erwachsene": ["Adults", "Volwassenen"],
  "ab 18 Jahren": ["18 years and older", "vanaf 18 jaar"],
  "Kinder": ["Children", "Kinderen"],
  "0 bis 17 Jahre": ["0 to 17 years", "0 tot 17 jaar"],
  "Alter Kind {n}": ["Age of child {n}", "Leeftijd kind {n}"],
  "Alter bei Anreise – wichtig für Kinderpreise.": ["Age on arrival – relevant for child rates.", "Leeftijd bij aankomst – belangrijk voor kinderprijzen."],
  "Anreise – Abreise": ["Check-in – check-out", "Aankomst – vertrek"],
  "egal": ["any", "maakt niet uit"],
  "Suche läuft …": ["Searching …", "Zoeken …"],
  "Erneut laden": ["Reload", "Opnieuw laden"],
  "Reisedaten wählen für Live-Preise": ["choose dates for live prices", "kies data voor actuele prijzen"],
  "Keine Unterkunft passt exakt zu deinen Filtern.": ["No accommodation matches your filters exactly.", "Geen accommodatie past precies bij je filters."],
  "Für {n} Gäste haben wir leider nichts gefunden. Probiere es mit weniger Personen.": ["Unfortunately we found nothing for {n} guests. Try fewer people.", "Helaas niets gevonden voor {n} gasten. Probeer het met minder personen."],
  "Knapp außerhalb deiner Filter": ["Just outside your filters", "Net buiten je filters"],
  "Vielleicht trotzdem das Richtige?": ["Maybe still the right one?", "Misschien toch de juiste?"],
  "Preise & Buchung auf der Website der Unterkunft": ["Prices & booking on the accommodation's website", "Prijzen & boeken op de website van de accommodatie"],
  "Details": ["Details", "Details"],
  "Live-Preis für deine Reisedaten": ["Live price for your dates", "Actuele prijs voor jouw data"],
  "Preis gerade nicht abrufbar.": ["Price currently unavailable.", "Prijs momenteel niet beschikbaar."],
  "Zur Buchung": ["Book", "Naar boeking"],
  "gesamt für {n} Nächte": ["total for {n} nights", "totaal voor {n} nachten"],
  "inkl. Endreinigung & Gebühren": ["incl. final cleaning & fees", "incl. eindschoonmaak & kosten"],
  "Nicht verfügbar": ["Not available", "Niet beschikbaar"],
  "Passende Termine in der Nähe": ["Matching dates nearby", "Passende data in de buurt"],
  "Belegung ansehen": ["View availability", "Beschikbaarheid bekijken"],
  "Vorheriges Bild": ["Previous image", "Vorige foto"],
  "Nächstes Bild": ["Next image", "Volgende foto"],
  "Verfügbarkeit prüfen": ["Check availability", "Beschikbaarheid controleren"],
  "Preis wird berechnet …": ["Calculating price …", "Prijs wordt berekend …"],
  "Preis gerade nicht abrufbar. Bitte später erneut versuchen.": ["Price currently unavailable. Please try again later.", "Prijs momenteel niet beschikbaar. Probeer het later opnieuw."],
  "Erneut versuchen": ["Try again", "Opnieuw proberen"],
  "Diese Unterkunft ist für maximal {n} Gäste.": ["This accommodation sleeps at most {n} guests.", "Deze accommodatie is voor maximaal {n} gasten."],
  "Gäste anpassen": ["Adjust guests", "Gasten aanpassen"],
  "Weiter zur Buchung": ["Continue to booking", "Verder naar boeking"],
  "Für diese Daten nicht verfügbar.": ["Not available for these dates.", "Niet beschikbaar voor deze data."],
  "Andere Daten wählen": ["Choose other dates", "Andere data kiezen"],
  "Belegung gerade nicht abrufbar.": ["Availability currently unavailable.", "Beschikbaarheid momenteel niet op te halen."],
  "Anreise nur sonntags": ["Arrival on Sundays only", "Aankomst alleen op zondag"],
  "Anreise nur montags": ["Arrival on Mondays only", "Aankomst alleen op maandag"],
  "Anreise nur dienstags": ["Arrival on Tuesdays only", "Aankomst alleen op dinsdag"],
  "Anreise nur mittwochs": ["Arrival on Wednesdays only", "Aankomst alleen op woensdag"],
  "Anreise nur donnerstags": ["Arrival on Thursdays only", "Aankomst alleen op donderdag"],
  "Anreise nur freitags": ["Arrival on Fridays only", "Aankomst alleen op vrijdag"],
  "Anreise nur samstags": ["Arrival on Saturdays only", "Aankomst alleen op zaterdag"],
  "So": ["Su", "zo"],
  "Mo": ["Mo", "ma"],
  "Di": ["Tu", "di"],
  "Mi": ["We", "wo"],
  "Do": ["Th", "do"],
  "Fr": ["Fr", "vr"],
  "Sa": ["Sa", "za"],
  // Handy: Filter-Sheet, Sortier-Pop-up, Buchungsleiste, Galerie
  "Filter": ["Filters", "Filters"],
  "Filter ({n} aktiv)": ["Filters ({n} active)", "Filters ({n} actief)"],
  "Sortieren nach": ["Sort by", "Sorteren op"],
  "Empfohlen": ["Recommended", "Aanbevolen"],
  "Preis: aufsteigend": ["Price: low to high", "Prijs: oplopend"],
  "Preis: absteigend": ["Price: high to low", "Prijs: aflopend"],
  "Ergebnisse anzeigen": ["Show results", "Resultaten tonen"],
  "{n} Unterkunft anzeigen": ["Show {n} accommodation", "{n} accommodatie tonen"],
  "{n} Unterkünfte anzeigen": ["Show {n} accommodations", "{n} accommodaties tonen"],
  "Keine Treffer – Filter lockern": ["No matches – loosen filters", "Geen resultaten – filters verruimen"],
  "Preisdetails": ["Price details", "Prijsdetails"],
  "Bild {n}": ["Image {n}", "Afbeelding {n}"],
};

/* Labels that come back from the JSON API (price breakdown, errors, feature labels …). */
const API = {
  "Grundpreis": ["Base price", "Basisprijs"],
  "Kinder-Rabatt": ["Child discount", "Kinderkorting"],
  "Endreinigung": ["Final cleaning", "Eindschoonmaak"],
  "Gästetaxe": ["Tourist tax", "Toeristenbelasting"],
  "Kurtaxe": ["Tourist tax", "Toeristenbelasting"],
  "Zusatz": ["Extra", "Extra"],
  "Unterkunft nicht gefunden.": ["Accommodation not found.", "Accommodatie niet gevonden."],
  "Bitte gültige An- und Abreise wählen.": ["Please choose valid check-in and check-out dates.", "Kies een geldige aankomst- en vertrekdatum."],
  "Bitte Vorname, Nachname und E-Mail angeben.": ["Please enter first name, last name and email.", "Vul voornaam, achternaam en e-mail in."],
  "Bitte eine gültige E-Mail-Adresse angeben.": ["Please enter a valid email address.", "Vul een geldig e-mailadres in."],
  "Diese Unterkunft bietet keine Online-Buchung.": ["This accommodation does not offer online booking.", "Deze accommodatie biedt geen online boeking."],
  "Bitte ein Zimmer auswählen.": ["Please select a room.", "Selecteer een kamer."],
  "Für diese Daten leider nicht mehr verfügbar.": ["Unfortunately no longer available for these dates.", "Helaas niet meer beschikbaar voor deze data."],
  "Buchung fehlgeschlagen. Bitte später erneut versuchen.": ["Booking failed. Please try again later.", "Boeking mislukt. Probeer het later opnieuw."],
  "Buchung fehlgeschlagen.": ["Booking failed.", "Boeking mislukt."],
  "Preis konnte nicht geladen werden.": ["The price could not be loaded.", "De prijs kon niet worden geladen."],
  "Kalender konnte nicht geladen werden.": ["The calendar could not be loaded.", "De kalender kon niet worden geladen."],
  "Partner-Buchung abgelehnt.": ["Partner booking rejected.", "Partnerboeking geweigerd."],
};
const API_KEYS = new Set(["error", "label", "type", "badge"]);

/* ------------------------------------------------------------------ */
/* SEO landing pages (composed sentences) — per language              */
/* ------------------------------------------------------------------ */
// Named templates, {vars} are substituted. German is authoritative for de.
const SX = {
  default_desc: {
    de: "VALUERO – {tag}: Ferienwohnungen, Chalets & Appartements im Hochmontafon mit Live-Preisen direkt buchen. Dazu Gastronomie & Events.",
    en: "VALUERO – {tag}: book holiday apartments, chalets & apartments in the Hochmontafon (Austria) directly with the host, with live prices. Plus dining & events.",
    nl: "VALUERO – {tag}: boek vakantiehuizen, chalets & appartementen in het Hochmontafon (Oostenrijk) direct bij de gastheer, met actuele prijzen. Plus horeca & evenementen.",
  },
  // Gäste aus dem Ausland suchen mit Land („Austria“, „Oostenrijk“) – daher im Titel
  acc_title: { de: "{label} {name} – jetzt buchen | VALUERO", en: "{label} {name}, Austria – book direct | VALUERO", nl: "{label} {name}, Oostenrijk – direct boeken | VALUERO" },
  acc_h1: { de: "{label} {where}", en: "{label} {where}", nl: "{label} {where}" },
  acc_intro: {
    de: "{label} {where}: Entdecke handverlesene {labelLower} für {benefit}. Auf VALUERO vergleichst du Ausstattung und Lage, siehst tagesaktuelle Preise und buchst viele Unterkünfte direkt online.",
    en: "{label} {where}: discover hand-picked {labelLower} for {benefit}. On VALUERO you compare amenities and location, see up-to-date prices and book many accommodations directly online.",
    nl: "{label} {where}: ontdek zorgvuldig geselecteerde {labelLower} voor {benefit}. Op VALUERO vergelijk je voorzieningen en ligging, zie je actuele prijzen en boek je veel accommodaties direct online.",
  },
  acc_desc: {
    de: "{label} {where} ✓ handverlesen ✓ tagesaktuelle Preise ✓ direkt online buchen. Jetzt deine {one} im Hochmontafon finden.",
    en: "{label} {where} ✓ hand-picked ✓ up-to-date prices ✓ book directly online. Find your {one} in the Hochmontafon now.",
    nl: "{label} {where} ✓ zorgvuldig geselecteerd ✓ actuele prijzen ✓ direct online boeken. Vind nu jouw {one} in het Hochmontafon.",
  },
  acc_keywords: {
    de: "{label}, {one} {name}, Unterkunft {name}, Montafon, Hochmontafon, buchen",
    en: "{label}, {one} {name}, accommodation {name}, Montafon, Hochmontafon, Austria, Vorarlberg, book direct",
    nl: "{label}, {one} {name}, accommodatie {name}, vakantiehuis {name}, Montafon, Oostenrijk, Vorarlberg, wintersport, direct boeken",
  },
  acc_faq_q: { de: "Wie finde ich eine {one} {where}?", en: "How do I find a {one} {where}?", nl: "Hoe vind ik een {one} {where}?" },
  acc_faq_a: {
    de: "Gib oben deine Reisedaten ein, filtere nach Ausstattung und vergleiche verfügbare {labelLower} {where} mit tagesaktuellen Preisen.",
    en: "Enter your travel dates above, filter by amenities and compare available {labelLower} {where} with up-to-date prices.",
    nl: "Vul hierboven je reisdata in, filter op voorzieningen en vergelijk beschikbare {labelLower} {where} met actuele prijzen.",
  },
  acc_eyebrow: { de: "Unterkünfte · {name}", en: "Accommodations · {name}", nl: "Accommodaties · {name}" },
  urlaub_title: { de: "{h1} {where} – Unterkünfte & Tipps | VALUERO", en: "{h1} {where}, Austria – accommodation & tips | VALUERO", nl: "{h1} {where}, Oostenrijk – accommodaties & tips | VALUERO" },
  urlaub_desc: {
    de: "{h1} {where}: passende Unterkünfte mit tagesaktuellen Preisen, Tipps und Highlights. Jetzt planen und direkt online buchen.",
    en: "{h1} {where} (Vorarlberg, Austria): suitable accommodation with up-to-date prices, tips and highlights. Plan now and book directly with the host.",
    nl: "{h1} {where} (Vorarlberg, Oostenrijk): passende vakantiehuizen en appartementen met actuele prijzen, tips en hoogtepunten. Plan nu en boek direct bij de gastheer.",
  },
  urlaub_keywords: { de: "{h1}, {h1} {name}, Montafon, Unterkunft, buchen", en: "{h1}, {h1} {name}, {h1} Austria, Montafon, accommodation, book direct", nl: "{h1}, {h1} {name}, {h1} Oostenrijk, Montafon, vakantiehuis, appartement, direct boeken" },
  urlaub_faq_q: { de: "Wann ist die beste Zeit für {h1} {where}?", en: "When is the best time for a {h1Lower} {where}?", nl: "Wanneer is de beste tijd voor {h1Lower} {where}?" },
  urlaub_faq_a: {
    de: "Das Hochmontafon ist ganzjährig ein tolles Ziel – im Winter für Skifahren, im Sommer für Wandern und Bergtouren. Prüfe die Verfügbarkeit deiner Wunschunterkunft direkt online.",
    en: "The Hochmontafon is a great destination all year round – for skiing in winter, for hiking and mountain tours in summer. Check the availability of your preferred accommodation directly online.",
    nl: "Het Hochmontafon is het hele jaar door een geweldige bestemming – in de winter om te skiën, in de zomer om te wandelen en bergtochten te maken. Controleer direct online de beschikbaarheid van je favoriete accommodatie.",
  },
  urlaub_eyebrow: { de: "Urlaub · {name}", en: "Holidays · {name}", nl: "Vakantie · {name}" },
  urlaub_crumb: { de: "Urlaub", en: "Holidays", nl: "Vakantie" },
  gastro_title: { de: "{label} {name} – die besten Adressen | VALUERO", en: "{label} {name} – the best addresses | VALUERO", nl: "{label} {name} – de beste adressen | VALUERO" },
  gastro_desc: {
    de: "{label} {where}: {intro} Entdecke die besten gastronomischen Adressen im Hochmontafon.",
    en: "{label} {where}: {intro} Discover the best places to eat and drink in the Hochmontafon.",
    nl: "{label} {where}: {intro} Ontdek de beste adressen om te eten en te drinken in het Hochmontafon.",
  },
  gastro_keywords: { de: "{label}, {one} {name}, Gastronomie Montafon, essen {name}", en: "{label}, {one} {name}, dining Montafon, eat {name}", nl: "{label}, {one} {name}, eten & drinken Montafon, eten {name}" },
  gastro_eyebrow: { de: "Gastronomie · {name}", en: "Dining · {name}", nl: "Eten & drinken · {name}" },
  event_title: { de: "{label} im Montafon | VALUERO", en: "{label} in the Montafon | VALUERO", nl: "{label} in het Montafon | VALUERO" },
  event_h1: { de: "{label} im Hochmontafon", en: "{label} in the Hochmontafon", nl: "{label} in het Hochmontafon" },
  event_desc: {
    de: "{intro} Alle {labelLower} im Montafon auf einen Blick.",
    en: "{intro} All {labelLower} in the Montafon at a glance.",
    nl: "{intro} Alle {labelLower} in het Montafon in één oogopslag.",
  },
  event_keywords: { de: "{label}, Veranstaltungen Montafon, Events Gaschurn", en: "{label}, events Montafon, events Gaschurn", nl: "{label}, evenementen Montafon, evenementen Gaschurn" },
  faq1_q: { de: "Wie buche ich eine Unterkunft im Montafon?", en: "How do I book accommodation in the Montafon?", nl: "Hoe boek ik een accommodatie in het Montafon?" },
  faq1_a: {
    de: "Wähle auf VALUERO deine Reisedaten, vergleiche verfügbare Unterkünfte mit tagesaktuellen Preisen und buche viele davon direkt online – oder gehe auf die Website der Unterkunft.",
    en: "Choose your travel dates on VALUERO, compare available accommodations with up-to-date prices and book many of them directly online – or go to the accommodation's website.",
    nl: "Kies op VALUERO je reisdata, vergelijk beschikbare accommodaties met actuele prijzen en boek er veel direct online – of ga naar de website van de accommodatie.",
  },
  faq2_q: { de: "Sind die angezeigten Preise tagesaktuell?", en: "Are the prices shown up to date?", nl: "Zijn de getoonde prijzen actueel?" },
  faq2_a: {
    de: "Ja. Bei angebundenen Unterkünften siehst du live die aktuelle Verfügbarkeit und den Preis für deinen gewählten Zeitraum.",
    en: "Yes. For connected accommodations you see live availability and the price for your chosen period.",
    nl: "Ja. Bij aangesloten accommodaties zie je live de actuele beschikbaarheid en de prijs voor jouw gekozen periode.",
  },
  faq3_q: { de: "Welche Orte gehören zum Hochmontafon?", en: "Which villages belong to the Hochmontafon?", nl: "Welke dorpen horen bij het Hochmontafon?" },
  faq3_a: {
    de: "Zum Hochmontafon zählen unter anderem Gaschurn, Partenen, St. Gallenkirch und Garfrescha – alle mit direktem Zugang zu den Skigebieten und Wanderregionen.",
    en: "The Hochmontafon includes Gaschurn, Partenen, St. Gallenkirch and Garfrescha, among others – all with direct access to the ski areas and hiking regions.",
    nl: "Tot het Hochmontafon behoren onder meer Gaschurn, Partenen, St. Gallenkirch en Garfrescha – allemaal met directe toegang tot de skigebieden en wandelregio's.",
  },
};

// Per-slug labels for the SEO tables in server.js.
const SEO = {
  loc: {
    montafon: { where: ["in the Montafon", "in het Montafon"] },
    hochmontafon: { where: ["in the Hochmontafon", "in het Hochmontafon"] },
    gaschurn: { where: ["in Gaschurn", "in Gaschurn"] },
    "st-gallenkirch": { where: ["in St. Gallenkirch", "in St. Gallenkirch"] },
    partenen: { where: ["in Partenen", "in Partenen"] },
    garfrescha: { where: ["in Garfrescha", "in Garfrescha"] },
  },
  acc: {
    ferienwohnung: { label: ["Holiday apartments", "Vakantieappartementen"], one: ["holiday apartment", "vakantieappartement"], benefit: ["a flexible self-catering holiday", "een flexibele vakantie op eigen gelegenheid"] },
    appartement: { label: ["Apartments", "Appartementen"], one: ["apartment", "appartement"], benefit: ["modern comfort with your own kitchen", "modern comfort met eigen keuken"] },
    chalet: { label: ["Chalets", "Chalets"], one: ["chalet", "chalet"], benefit: ["rustic cosiness with plenty of privacy", "rustieke gezelligheid met veel privacy"] },
    ferienhaus: { label: ["Holiday homes", "Vakantiehuizen"], one: ["holiday home", "vakantiehuis"], benefit: ["having the whole house to yourself", "het hele huis voor jezelf"] },
    "ski-in-ski-out": { label: ["Ski-in/ski-out accommodations", "Ski-in-ski-out accommodaties"], one: ["ski-in/ski-out accommodation", "ski-in-ski-out accommodatie"], benefit: ["direct access to the slopes", "directe toegang tot de piste"] },
    bauernhof: { label: ["Farm holidays", "Vakanties op de boerderij"], one: ["farm stay", "boerderijverblijf"], benefit: ["nature at its purest and animals up close", "pure natuur en dieren van dichtbij"] },
    wellness: { label: ["Accommodations with wellness", "Accommodaties met wellness"], one: ["wellness accommodation", "wellness-accommodatie"], benefit: ["sauna, steam bath & relaxation", "sauna, stoombad & ontspanning"] },
    "mit-pool": { label: ["Accommodations with pool", "Accommodaties met zwembad"], one: ["accommodation with pool", "accommodatie met zwembad"], benefit: ["swimming fun after a day in the mountains", "zwemplezier na een dag in de bergen"] },
    haustierfreundlich: { label: ["Pet-friendly accommodations", "Huisdiervriendelijke accommodaties"], one: ["pet-friendly accommodation", "huisdiervriendelijke accommodatie"], benefit: ["a holiday with your four-legged friend", "een vakantie met je viervoeter"] },
    familienfreundlich: { label: ["Family-friendly accommodations", "Gezinsvriendelijke accommodaties"], one: ["family-friendly accommodation", "gezinsvriendelijke accommodatie"], benefit: ["a relaxed family holiday", "een ontspannen gezinsvakantie"] },
  },
  vac: {
    // NL: Niederländer suchen „wintersport“ (häufiger als „skivakantie“)
    skiurlaub: { h1: ["Ski holiday", "Wintersport"], intro: ["The Montafon is a winter dream: over 200 km of pistes, modern lifts and snow-sure slopes from Silvretta Montafon to Gargellen. From your accommodation straight onto the piste, in the evening to a cosy mountain hut – find your ski accommodation here with up-to-date prices.", "Het Montafon is een winterdroom: ruim 200 kilometer piste, moderne liften en sneeuwzekere hellingen van Silvretta Montafon tot Gargellen. Van je accommodatie direct de piste op, 's avonds naar een gezellige berghut – vind hier je skiaccommodatie met actuele prijzen."] },
    winterurlaub: { h1: ["Winter holiday", "Wintervakantie"], intro: ["Skiing, tobogganing, winter hiking or simply enjoying the snowy mountain panorama: winter in the Hochmontafon has something for everyone. Compare accommodations, see live prices and book many of them directly online.", "Skiën, sleeën, winterwandelen of gewoon genieten van het besneeuwde bergpanorama: de winter in het Hochmontafon heeft voor ieder wat wils. Vergelijk accommodaties, bekijk actuele prijzen en boek er veel direct online."] },
    wanderurlaub: { h1: ["Hiking holiday", "Wandelvakantie"], intro: ["From easy valley paths to high-alpine tours around Piz Buin and Vallüla: the Montafon is a hiker's paradise. Find the right accommodation as a base camp for your mountain tours.", "Van gemoedelijke dalwandelingen tot hoogalpiene tochten rond Piz Buin en Vallüla: het Montafon is een paradijs voor wandelaars. Vind de juiste accommodatie als basiskamp voor je bergtochten."] },
    sommerurlaub: { h1: ["Summer holiday", "Zomervakantie"], intro: ["Mountain air, mountain lakes and endless hiking trails – summer in the Hochmontafon is wonderfully cool and active. Here you will find holiday apartments and chalets for your summer holiday.", "Berglucht, bergmeren en eindeloze wandelroutes – de zomer in het Hochmontafon is heerlijk koel en actief. Hier vind je vakantieappartementen en chalets voor je zomervakantie."] },
    familienurlaub: { h1: ["Family holiday", "Gezinsvakantie"], intro: ["Child-friendly accommodations, safe hiking trails and plenty of space to play: the Montafon is ideal for a family holiday. We show you family-friendly holiday apartments with live prices.", "Kindvriendelijke accommodaties, veilige wandelpaden en volop ruimte om te spelen: het Montafon is ideaal voor een gezinsvakantie. Wij tonen je gezinsvriendelijke vakantieappartementen met actuele prijzen."] },
    wellnessurlaub: { h1: ["Wellness holiday", "Wellnessvakantie"], intro: ["Sauna, steam bath and mountain panorama: after an active day you relax in our wellness accommodations in the Hochmontafon. Compare now and book directly.", "Sauna, stoombad en bergpanorama: na een actieve dag ontspan je in onze wellness-accommodaties in het Hochmontafon. Vergelijk nu en boek direct."] },
    bergurlaub: { h1: ["Mountain holiday", "Bergvakantie"], intro: ["In the heart of the Hochmontafon mountains – at up to 1,500 m above sea level. Enjoy pure mountain air, panoramas and peace in a hand-picked accommodation.", "Midden in de bergen van het Hochmontafon – tot op 1.500 m hoogte. Geniet van pure berglucht, panorama en rust in een zorgvuldig geselecteerde accommodatie."] },
    gruppenreise: { h1: ["Group trips & large accommodations", "Groepsreizen & grote accommodaties"], intro: ["A larger group? In the Montafon you will find spacious holiday homes and apartments for families, friends and clubs – with room for many and live prices.", "Met een grotere groep? In het Montafon vind je ruime vakantiehuizen en appartementen voor families, vrienden en verenigingen – met plek voor velen en actuele prijzen."] },
    romantikurlaub: { h1: ["Romantic getaway", "Romantische vakantie"], intro: ["Just the two of you in the mountains: cosy chalets, open fires and starry skies above the Montafon. Find the perfect accommodation for your romantic break.", "Samen met z'n tweeën in de bergen: gezellige chalets, haardvuur en een sterrenhemel boven het Montafon. Vind de perfecte accommodatie voor jullie romantische uitje."] },
  },
  gastro: {
    restaurants: { label: ["Restaurants", "Restaurants"], one: ["restaurant", "restaurant"], intro: ["From classic Austrian to modern: the best restaurants in the Hochmontafon for your dinner after a day in the mountains.", "Van klassiek Oostenrijks tot modern: de beste restaurants van het Hochmontafon voor je diner na een dag in de bergen."] },
    cafes: { label: ["Cafés & pastry shops", "Cafés & banketbakkerijen"], one: ["café", "café"], intro: ["Coffee, homemade cakes and mountain views – the most beautiful cafés and pastry shops in the Montafon.", "Koffie, huisgemaakt gebak en bergpanorama – de mooiste cafés en banketbakkerijen van het Montafon."] },
    pizzeria: { label: ["Pizzerias", "Pizzeria's"], one: ["pizzeria", "pizzeria"], intro: ["Crispy pizza and Italian classics in the heart of the Montafon.", "Knapperige pizza en Italiaanse klassiekers midden in het Montafon."] },
  },
  event: {
    feste: { label: ["Festivals & tent parties", "Feesten & tentfeesten"], intro: ["Tent parties, village festivals and celebrations in the Hochmontafon – you won't miss a highlight here.", "Tentfeesten, dorpsfeesten en vieringen in het Hochmontafon – hier mis je geen hoogtepunt."] },
    konzerte: { label: ["Concerts & music", "Concerten & muziek"], intro: ["Live music and concerts in the Montafon.", "Livemuziek en concerten in het Montafon."] },
    sommer: { label: ["Summer events", "Zomerevenementen"], intro: ["What's on in the Montafon summer? All festivals, markets and highlights at a glance.", "Wat is er te doen in de Montafon-zomer? Alle feesten, markten en hoogtepunten in één oogopslag."] },
    winter: { label: ["Winter events", "Winterevenementen"], intro: ["Winter events, ski-hut parties and highlights in the Hochmontafon.", "Winterevenementen, skihutfeesten en hoogtepunten in het Hochmontafon."] },
  },
};

/* ------------------------------------------------------------------ */
/* Lookup helpers                                                      */
/* ------------------------------------------------------------------ */
const IDX = { en: 0, nl: 1 };
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const encode = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const encodeAttr = (s) => encode(s).replace(/"/g, "&quot;");

function pickFrom(table, key, lang) {
  const e = table[key];
  return e ? e[IDX[lang]] : undefined;
}
function lookup(key, lang) {
  let v = pickFrom(UI, key, lang);
  if (v === undefined) v = pickFrom(JS, key, lang);
  if (v === undefined) v = pickFrom(API, key, lang);
  if (v === undefined) v = pickFrom(CONTENT, key, lang);
  return v;
}

// Translate a plain (entity-decoded) string; returns undefined when nothing matched.
function translatePlain(text, lang) {
  const direct = lookup(text, lang);
  if (direct !== undefined) return direct;
  if (text.indexOf(" · ") !== -1) {
    let any = false;
    const pieces = text.split(" · ").map((p) => {
      const r = translatePlain(p, lang);
      if (r !== undefined) any = true;
      return r === undefined ? p : r;
    });
    if (any) return pieces.join(" · ");
  }
  for (const [re, tr] of RULES) if (re.test(text)) return text.replace(re, tr[IDX[lang]]);
  // gekürzter Text („…“) eines gepflegten Inhalts → passend gekürzte Übersetzung
  if (text.endsWith("…") && text.length > 40) {
    const pre = text.slice(0, -1).trim();
    const full = Object.keys(CONTENT).find((k) => k.startsWith(pre));
    if (full) {
      const tr = pickFrom(CONTENT, full, lang);
      const cut = tr.slice(0, pre.length + 10);
      return (cut.length < tr.length ? cut.replace(/\s+\S*$/, "") : cut).replace(/[\s,.;:–-]+$/, "") + "…";
    }
  }
  // automatische Übersetzung (Fallback für Texte ohne Tabellen-Eintrag – z. B. neue Events, Gastgeber-Texte)
  const dv = dynLookup(text, lang);
  if (dv !== undefined) return dv;
  let out = text;
  let hit = false;
  // longest first so that specific fragments win over short ones
  for (const p of PARTS_SORTED) {
    if (out.includes(p[0])) {
      out = out.split(p[0]).join(p[IDX[lang] + 1]);
      hit = true;
    }
  }
  if (hit) return out;
  return undefined;
}
const PARTS_SORTED = PARTS.slice().sort((a, b) => b[0].length - a[0].length);

/* ------------------------------------------------------------------ */
/* Automatische Übersetzung (Fallback)                                 */
/* Texte ohne Tabellen-Eintrag werden gesammelt, im Hintergrund von     */
/* server.js übersetzt (Claude) und gespeichert. Bis dahin: Deutsch.    */
/* Rechtstexte (AGB, Datenschutz, Impressum) bleiben bewusst deutsch.   */
/* ------------------------------------------------------------------ */
const DYN = new Map();
const DYN_PENDING = new Map();
let dynOn = false;
const dynKey = (text, lang) => lang + "\u0001" + text;
function dynEligible(text) {
  if (text.length < 12 || text.length > 4000) return false;
  if (!/\s/.test(text) || !/[A-Za-zÄÖÜäöüß]{3,}/.test(text)) return false;
  if (/^(https?:|www\.|mailto:|tel:)/i.test(text) || /^[\w.+-]+@[\w-]+\.[\w.]+$/.test(text)) return false;
  return true;
}
function dynLookup(text, lang) {
  const v = DYN.get(dynKey(text, lang));
  if (v !== undefined) return v;
  if (!dynOn || !dynEligible(text)) return undefined;
  const st = store();
  if (st && /^\/(agb|datenschutz|impressum|admin|api)(\/|$)/.test(st.path || "")) return undefined;
  if (DYN_PENDING.size < 5000) DYN_PENDING.set(dynKey(text, lang), { text, lang });
  return undefined;
}
const dyn = {
  enable: (on) => (dynOn = !!on),
  load: (rows) => rows.forEach((r) => DYN.set(dynKey(r.src, r.lang), r.text)),
  set: (src, lang, text) => DYN.set(dynKey(src, lang), text),
  // bis zu n offene Texte einer Sprache entnehmen
  take(n, lang) {
    const out = [];
    for (const [k, v] of DYN_PENDING) {
      if (v.lang !== lang) continue;
      DYN_PENDING.delete(k);
      if (!DYN.has(k)) out.push(v.text);
      if (out.length >= n) break;
    }
    return out;
  },
  pending: () => DYN_PENDING.size,
  size: () => DYN.size,
};

// Strukturdaten (JSON-LD) in der Seitensprache: Beschreibungen, Ausstattung, Stichworte
const LD_KEYS = new Set(["description", "keywords", "servesCuisine", "areaServed"]);
const LD_NAME_TYPES = new Set(["LocationFeatureSpecification", "Accommodation", "TouristDestination"]);
function localizeLd(o, lang) {
  lang = lang || getLang();
  if (lang === DEFAULT || !IDX.hasOwnProperty(lang)) return o;
  const tr = (v) => {
    if (typeof v !== "string") return v;
    const r = translatePlain(v, lang);
    return r === undefined ? v : r;
  };
  const walk = (x) => {
    if (Array.isArray(x)) return x.map(walk);
    if (!x || typeof x !== "object") return x;
    const out = {};
    for (const [k, v] of Object.entries(x)) {
      if (LD_KEYS.has(k)) out[k] = Array.isArray(v) ? v.map(tr) : tr(v);
      else if (k === "name" && LD_NAME_TYPES.has(x["@type"])) out[k] = tr(v);
      else out[k] = walk(v);
    }
    return out;
  };
  return walk(o);
}

// Translate the HTML produced by the page templates.
function translateHtml(html, lang) {
  if (lang === DEFAULT || !IDX.hasOwnProperty(lang)) return html;
  // Plain (non-HTML) responses such as the error text.
  if (html.indexOf("<") === -1) {
    const r = translatePlain(decode(html.trim()), lang);
    return r === undefined ? html : encode(r);
  }
  const segs = html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>)/i);
  for (let i = 0; i < segs.length; i += 2) {
    let s = segs[i];
    // text nodes
    s = s.replace(/>([^<>]*[A-Za-zÄÖÜäöüß][^<>]*)</g, (m, txt) => {
      const lead = txt.match(/^\s*/)[0];
      const trail = txt.match(/\s*$/)[0];
      const core = decode(txt.trim().replace(/\s+/g, " "));
      const r = translatePlain(core, lang);
      return r === undefined ? m : ">" + lead + encode(r) + trail + "<";
    });
    // attributes
    s = s.replace(/(\s(?:placeholder|title|aria-label|alt|content))="([^"]*)"/g, (m, attr, val) => {
      if (!/[A-Za-zÄÖÜäöüß]/.test(val)) return m;
      const r = translatePlain(decode(val), lang);
      return r === undefined ? m : attr + '="' + encodeAttr(r) + '"';
    });
    // internal links / form targets get the language prefix (language switchers opt out via data-ls)
    s = s.replace(/<(a|form)\b[^>]*>/g, (tag) => {
      if (tag.indexOf("data-ls") !== -1) return tag;
      return tag.replace(/\b(href|action)="(\/[^"]*)"/, (m, attr, val) => attr + '="' + localizePath(val, lang) + '"');
    });
    segs[i] = s;
  }
  return segs.join("");
}

// Translate selected string fields of a JSON API payload.
function translateJson(v, lang) {
  if (lang === DEFAULT || !IDX.hasOwnProperty(lang)) return v;
  if (Array.isArray(v)) return v.map((x) => translateJson(x, lang));
  if (v && typeof v === "object") {
    const out = {};
    for (const k of Object.keys(v)) {
      const val = v[k];
      if (typeof val === "string" && API_KEYS.has(k)) {
        const r = lookup(val, lang);
        out[k] = r === undefined ? val : r;
        if (k === "type") out.typeDe = val; // filters compare against the German value
      } else out[k] = translateJson(val, lang);
    }
    return out;
  }
  return v;
}

// Named, parameterised sentence (SEO landing pages …).
function sx(key, vars, lang) {
  lang = lang || getLang();
  const t = SX[key];
  const tpl = (t && (t[lang] || t.de)) || key;
  return tpl.replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] != null ? vars[k] : m));
}
// Label of an SEO table entry in the current language (German = the entry itself).
function seoLabel(kind, entry, field, lang) {
  lang = lang || getLang();
  if (lang === DEFAULT) return entry[field];
  const e = SEO[kind] && SEO[kind][entry.slug];
  const v = e && e[field];
  return v ? v[IDX[lang]] : entry[field];
}
// Translate using the browser-script table only (e.g. "Zimmer" as a single room).
function tjs(text, lang) {
  lang = lang || getLang();
  if (lang === DEFAULT) return text;
  const v = pickFrom(JS, text, lang);
  return v === undefined ? text : v;
}
// Generic one-off string translation from the UI table (falls back to the German text).
function t(text, lang) {
  lang = lang || getLang();
  if (lang === DEFAULT) return text;
  const r = translatePlain(text, lang);
  return r === undefined ? text : r;
}

// ---- dates ----
const MONTHS = {
  de: ["Jänner", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  nl: ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"],
};
const MONTHS_SHORT = {
  de: ["Jän", "Feb", "März", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  nl: ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"],
};
const WEEKDAYS = {
  de: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  nl: ["zo", "ma", "di", "wo", "do", "vr", "za"],
};

/* ------------------------------------------------------------------ */
/* Browser bootstrap, language switcher, hreflang                      */
/* ------------------------------------------------------------------ */
function clientBootstrap(lang) {
  lang = lang || getLang();
  const dict = {};
  if (lang !== DEFAULT) for (const k of Object.keys(JS)) dict[k] = JS[k][IDX[lang]];
  const json = JSON.stringify(dict).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return (
    "<script>window.__LANG=" + JSON.stringify(lang) + ";window.__BASE=" + JSON.stringify(lang === DEFAULT ? "" : "/" + lang) +
    ";window.__LOCALE=" + JSON.stringify(NUM_LOCALE[lang]) + ";window.__T=" + json +
    ";window.T=function(s,v){var t=(window.__T&&window.__T[s]);if(t==null)t=s;if(v)for(var k in v)t=t.split('{'+k+'}').join(v[k]);return t;};</script>"
  );
}

// Path + query of the current request without the language prefix (for the switcher).
function currentPath() {
  const s = store();
  return s && s.url ? s.url : "/";
}
function switcherHTML(extraClass) {
  const cur = getLang();
  const p = currentPath();
  const links = LANGS.map((l) => {
    const href = l === DEFAULT ? p : localizePath(p, l);
    const on = l === cur;
    return `<a href="${encodeAttr(href)}" data-ls hreflang="${l}" lang="${l}" title="${LANG_LABEL[l]}"${on ? ' aria-current="true" class="on"' : ""}>${l.toUpperCase()}</a>`;
  }).join("");
  // aria-label is intentionally trilingual so it is understood regardless of the page language
  return `<div class="lang-sw${extraClass ? " " + extraClass : ""}" role="group" aria-label="Sprache / Language / Taal">${links}</div>`;
}
function hreflangTags(origin) {
  const s = store();
  const path = s && s.path ? s.path : "/";
  const tags = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${encodeAttr(origin + localizePath(path, l))}">`);
  tags.push(`<link rel="alternate" hreflang="x-default" href="${encodeAttr(origin + path)}">`);
  return tags.join("\n");
}

/* ------------------------------------------------------------------ */
/* Express middleware                                                  */
/* ------------------------------------------------------------------ */
function middleware(req, res, next) {
  let lang = DEFAULT;
  const m = /^\/(en|nl)(?=\/|$)/.exec(req.url.split("?")[0]);
  if (m) {
    lang = m[1];
    req.url = req.url.slice(m[0].length) || "/";
    if (req.url[0] !== "/") req.url = "/" + req.url; // "/en?x=1" → "/?x=1"
  }
  const bare = req.url.split("?")[0];
  // The admin area stays German; /en/admin is just /admin.
  if (/^\/admin(\/|$)/.test(bare)) lang = DEFAULT;
  // The JSON API follows the language of the page that calls it (?lang=, else Referer).
  if (/^\/api\//.test(bare)) {
    let q = null;
    const qm = /[?&]lang=(en|nl|de)\b/.exec(req.url);
    if (qm) q = qm[1];
    else {
      const ref = req.headers.referer || "";
      const rm = /^https?:\/\/[^/]+\/(en|nl)(?:\/|\?|#|$)/.exec(ref);
      q = rm ? rm[1] : null;
    }
    lang = q || DEFAULT;
  }
  req.lang = lang;
  const st = { lang, req, url: req.url, path: bare };

  if (lang !== DEFAULT) {
    const origSend = res.send.bind(res);
    res.send = function (body) {
      if (typeof body === "string") {
        const ct = String(res.get("Content-Type") || "");
        if (!ct || /text\/html/i.test(ct)) body = translateHtml(body, lang);
      }
      return origSend(body);
    };
    const origJson = res.json.bind(res);
    res.json = function (obj) {
      return origJson(translateJson(obj, lang));
    };
    const origRedirect = res.redirect.bind(res);
    res.redirect = function (a, b) {
      if (typeof a === "number") return origRedirect(a, localizePath(b, lang));
      return origRedirect(localizePath(a, lang));
    };
    res.setHeader("Content-Language", lang);
  }
  als.run(st, next);
}

module.exports = {
  LANGS, DEFAULT, LANG_LABEL, OG_LOCALE, IN_LANGUAGE, NUM_LOCALE,
  middleware, getLang, store, localizePath, translateHtml, translateJson, translatePlain, localizeLd, dyn,
  sx, seoLabel, t, tjs, clientBootstrap, switcherHTML, hreflangTags,
  MONTHS, MONTHS_SHORT, WEEKDAYS,
  _tables: { UI, JS, API, CONTENT, PARTS, RULES, SX, SEO },
};
