// Seite „Das Hochmontafon“ (Partenen bis St. Gallenkirch): Orte, Skigebiet, Winter, Sommer, Gästekarte, Anreise.
// Texte direkt dreisprachig (DE/EN/NL). Fakten recherchiert im November 2026 (montafon.at, silvretta-montafon.at,
// silvretta-bielerhoehe.at, Gemeinden Gaschurn/St. Gallenkirch) – Saisonzeiten jährlich prüfen.
const L = (de, en, nl) => ({ de, en, nl });

const REGION = {
  title: L("Das Hochmontafon", "The Hochmontafon", "Het Hochmontafon"),
  metaTitle: L(
    "Hochmontafon – Partenen, Gaschurn, St. Gallenkirch: Skigebiet, Wandern & Freizeit | VALUERO",
    "Hochmontafon – Partenen, Gaschurn, St. Gallenkirch: ski area, hiking & activities | VALUERO",
    "Hochmontafon – Partenen, Gaschurn, St. Gallenkirch: skigebied, wandelen & activiteiten | VALUERO"
  ),
  metaDesc: L(
    "Das Hochmontafon von Partenen bis St. Gallenkirch: Orte, Skigebiet Silvretta Montafon, Langlauf, Rodeln, Wandern, Hütten, Bike, Baden und Anreise – alles auf einen Blick.",
    "The Hochmontafon from Partenen to St. Gallenkirch: villages, the Silvretta Montafon ski area, cross-country skiing, tobogganing, hiking, huts, biking, swimming and getting there – at a glance.",
    "Het Hochmontafon van Partenen tot St. Gallenkirch: dorpen, skigebied Silvretta Montafon, langlaufen, rodelen, wandelen, hutten, fietsen, zwemmen en bereikbaarheid – alles in één overzicht."
  ),
  eyebrow: L("Region", "Region", "Regio"),
  lead: L(
    "Von Partenen am Fuß der Silvretta bis St. Gallenkirch: der hinterste Teil des Montafons – mit dem Skigebiet Silvretta Montafon, Dreitausendern rund um den Piz Buin und Wegen für jede Jahreszeit.",
    "From Partenen at the foot of the Silvretta to St. Gallenkirch: the innermost part of the Montafon – with the Silvretta Montafon ski area, 3,000-metre peaks around the Piz Buin and trails for every season.",
    "Van Partenen aan de voet van de Silvretta tot St. Gallenkirch: het achterste deel van het Montafon – met skigebied Silvretta Montafon, drieduizenders rond de Piz Buin en paden voor elk seizoen."
  ),
  placesTitle: L("Die Orte", "The villages", "De dorpen"),
  places: [
    {
      name: "Partenen", alt: "1.051 m",
      text: L(
        "Letzte Dauersiedlung vor der Bielerhöhe und Tor zur Silvretta. Hier starten Vermunt- und Tafamuntbahn; im Gemeindegebiet liegt der Piz Buin (3.312 m), der höchste Berg Vorarlbergs.",
        "The last permanent settlement before the Bielerhöhe and gateway to the Silvretta. The Vermunt and Tafamunt cable cars start here; the Piz Buin (3,312 m), Vorarlberg's highest mountain, lies within the municipality.",
        "De laatste permanent bewoonde plaats voor de Bielerhöhe en de poort naar de Silvretta. Hier vertrekken de Vermunt- en Tafamuntbahn; in de gemeente ligt de Piz Buin (3.312 m), de hoogste berg van Vorarlberg."
      ),
    },
    {
      name: "Gaschurn", alt: "979 m",
      text: L(
        "Zertifiziertes Wanderdorf mit der Pfarrkirche St. Michael, der Kapelle Maria Schnee (1637) und dem Alpin- und Tourismusmuseum im alten Frühmesshaus. Die Versettla Bahn führt direkt ins Skigebiet. Gaschurn (mit Partenen) ist mit 176,8 km² die flächengrößte Gemeinde Vorarlbergs.",
        "A certified hiking village with St. Michael's parish church, the Maria Schnee chapel (1637) and the Alpine and Tourism Museum in the old Frühmesshaus. The Versettla gondola leads straight into the ski area. Covering 176.8 km², Gaschurn (with Partenen) is Vorarlberg's largest municipality by area.",
        "Gecertificeerd wandeldorp met de parochiekerk St. Michael, de kapel Maria Schnee (1637) en het Alpine en Toerismemuseum in het oude Frühmesshaus. De Versettla Bahn brengt je direct naar het skigebied. Met 176,8 km² is Gaschurn (met Partenen) qua oppervlakte de grootste gemeente van Vorarlberg."
      ),
    },
    {
      name: "Gortipohl", alt: "950 m",
      text: L(
        "Ruhiger Ortsteil von St. Gallenkirch mit der Kuratienkirche hl. Nikolaus und dem Wasserfall des Balbierbachs – ideal für Gäste, die es gemütlich mögen.",
        "A quiet district of St. Gallenkirch with St. Nicholas' church and the Balbierbach waterfall – ideal for guests who like it peaceful.",
        "Rustig dorpsdeel van St. Gallenkirch met de kerk van de H. Nicolaas en de waterval van de Balbierbach – ideaal voor gasten die van rust houden."
      ),
    },
    {
      name: "St. Gallenkirch", alt: "878 m",
      text: L(
        "Drehscheibe zwischen Silvretta und Verwall: Pfarrkirche St. Gallus, überdachte Holzbrücke über die Ill und im Ortsteil Galgenul die Valisera- und Grasjochbahn samt Silvretta Park (600 Stellplätze). Über 120 km markierte Wanderwege; zum Ort gehört auch Garfrescha.",
        "The hub between the Silvretta and the Verwall: St. Gallus' parish church, a covered wooden bridge over the Ill and, in the Galgenul district, the Valisera and Grasjoch gondolas with the Silvretta Park (600 parking spaces). Over 120 km of marked trails; Garfrescha also belongs to the village.",
        "Draaischijf tussen Silvretta en Verwall: parochiekerk St. Gallus, een overdekte houten brug over de Ill en in het dorpsdeel Galgenul de Valisera- en Grasjochbahn met het Silvretta Park (600 parkeerplaatsen). Meer dan 120 km gemarkeerde wandelpaden; ook Garfrescha hoort bij het dorp."
      ),
    },
  ],
  skiTitle: L("Skigebiet Silvretta Montafon", "Silvretta Montafon ski area", "Skigebied Silvretta Montafon"),
  skiFacts: [
    [L("Pistenkilometer", "km of slopes", "km pistes"), "140"],
    [L("Bahnen & Lifte", "lifts", "liften"), "35"],
    [L("höchster Punkt", "highest point", "hoogste punt"), "2.430 m"],
    [L("über 1.500 m", "above 1,500 m", "boven 1.500 m"), "80 %"],
  ],
  skiText: L(
    "Einstiege im Hochmontafon: Valisera Bahn (10er-Gondel) und Grasjoch Bahn (8er-Gondel) in Galgenul/St. Gallenkirch, Garfrescha Bahn (Sessellift) in St. Gallenkirch sowie Versettla Bahn (6er-Gondel) in Gaschurn. Saison 2026/27: 27. November bis 11. April. Auf der Bielerhöhe – erreichbar mit Vermuntbahn und Tunnelbus – gibt es zusätzlich einen kleinen Schlepplift am Silvrettasee.",
    "Access points in the Hochmontafon: the Valisera gondola (10-seater) and Grasjoch gondola (8-seater) in Galgenul/St. Gallenkirch, the Garfrescha chairlift in St. Gallenkirch and the Versettla gondola (6-seater) in Gaschurn. Season 2026/27: 27 November to 11 April. On the Bielerhöhe – reached by the Vermunt cable car and tunnel bus – there is also a small drag lift by the Silvretta lake.",
    "Instappunten in het Hochmontafon: de Valisera Bahn (10-persoonsgondel) en Grasjoch Bahn (8-persoonsgondel) in Galgenul/St. Gallenkirch, de Garfrescha Bahn (stoeltjeslift) in St. Gallenkirch en de Versettla Bahn (6-persoonsgondel) in Gaschurn. Seizoen 2026/27: 27 november tot 11 april. Op de Bielerhöhe – bereikbaar met de Vermuntbahn en tunnelbus – is er bovendien een kleine sleeplift bij het Silvrettameer."
  ),
  winterTitle: L("Winter im Hochmontafon", "Winter in the Hochmontafon", "Winter in het Hochmontafon"),
  winter: [
    [L("Langlauf", "Cross-country skiing", "Langlaufen"), L(
      "Kostenlose Loipen in Partenen, Gaschurn, Galgenul und Gortipohl, verbunden durch Verbindungsloipen; Höhenloipen auf der Bielerhöhe.",
      "Free trails in Partenen, Gaschurn, Galgenul and Gortipohl, joined by connecting trails; high-altitude trails on the Bielerhöhe.",
      "Gratis loipes in Partenen, Gaschurn, Galgenul en Gortipohl, verbonden door verbindingsloipes; hooggelegen loipes op de Bielerhöhe."
    )],
    [L("Rodeln", "Tobogganing", "Rodelen"), L(
      "Nachtrodelbahn Garfrescha: 5,5 km, beleuchtet, ab Mitte Dezember dienstags, donnerstags und samstags – Rodelverleih an der Talstation.",
      "Garfrescha night toboggan run: 5.5 km, floodlit, from mid-December on Tuesdays, Thursdays and Saturdays – toboggan hire at the valley station.",
      "Nachtrodelbaan Garfrescha: 5,5 km, verlicht, vanaf half december op dinsdag, donderdag en zaterdag – rodelverhuur bij het dalstation."
    )],
    [L("Winterwandern & Schneeschuh", "Winter hiking & snowshoeing", "Winterwandelen & sneeuwschoenwandelen"), L(
      "Valisera-Weg, Themenweg „Vier Barga“ ab der Bergstation Versettla, Badmunt-Runde in St. Gallenkirch und die Schneeschuhroute Freda.",
      "The Valisera trail, the “Vier Barga” theme trail from the Versettla top station, the Badmunt loop in St. Gallenkirch and the Freda snowshoe route.",
      "De Valisera-Weg, het themapad „Vier Barga“ vanaf het bergstation Versettla, de Badmunt-ronde in St. Gallenkirch en de sneeuwschoenroute Freda."
    )],
    [L("Skitouren & Freeride", "Ski touring & freeride", "Toerskiën & freeride"), L(
      "In der Silvretta rund um die Bielerhöhe bis in den 3.000er-Bereich, z. B. zur Saarbrücker Hütte; markierte Freeride-Routen im Skigebiet.",
      "In the Silvretta around the Bielerhöhe up to around 3,000 m, e.g. to the Saarbrücker Hütte; marked freeride routes in the ski area.",
      "In de Silvretta rond de Bielerhöhe tot rond 3.000 m, bijv. naar de Saarbrücker Hütte; gemarkeerde freeride-routes in het skigebied."
    )],
    [L("Mountaincarts", "Mountain carts", "Mountaincarts"), L(
      "Seit dem Winter 2025/26 an der Talstation der Versettla Bahn in Gaschurn.",
      "Since winter 2025/26 at the valley station of the Versettla gondola in Gaschurn.",
      "Sinds de winter van 2025/26 bij het dalstation van de Versettla Bahn in Gaschurn."
    )],
  ],
  summerTitle: L("Sommer im Hochmontafon", "Summer in the Hochmontafon", "Zomer in het Hochmontafon"),
  summer: [
    [L("Wandern & Hütten", "Hiking & huts", "Wandelen & hutten"), L(
      "Mit der Tafamuntbahn zum Wiegensee (Europaschutzgebiet) oder zur Neuen Heilbronner Hütte; in der Silvretta Madlenerhaus, Wiesbadener Hütte und Saarbrücker Hütte, von Gaschurn durchs Garneratal zur Tübinger Hütte.",
      "Take the Tafamunt cable car to the Wiegensee (a European protected area) or the Neue Heilbronner Hütte; in the Silvretta the Madlenerhaus, Wiesbadener Hütte and Saarbrücker Hütte, and from Gaschurn through the Garnera valley to the Tübinger Hütte.",
      "Met de Tafamuntbahn naar de Wiegensee (Europees beschermd gebied) of de Neue Heilbronner Hütte; in de Silvretta het Madlenerhaus, de Wiesbadener Hütte en de Saarbrücker Hütte, en vanuit Gaschurn door het Garneradal naar de Tübinger Hütte."
    )],
    [L("Bielerhöhe & Silvretta-Stausee", "Bielerhöhe & Silvretta reservoir", "Bielerhöhe & Silvretta-stuwmeer"), L(
      "Auf 2.030 m, erreichbar mit Vermuntbahn und Tunnelbus. Wichtig: Die Silvretta-Hochalpenstraße ist auf Vorarlberger Seite gesperrt (Wiedereröffnung voraussichtlich 2029/30).",
      "At 2,030 m, reached by the Vermunt cable car and tunnel bus. Please note: the Silvretta High Alpine Road is closed on the Vorarlberg side (expected to reopen 2029/30).",
      "Op 2.030 m, bereikbaar met de Vermuntbahn en tunnelbus. Let op: de Silvretta-Hochalpenstraße is aan Vorarlbergse kant afgesloten (heropening naar verwachting 2029/30)."
    )],
    [L("Radfahren & Mountainbike", "Cycling & mountain biking", "Fietsen & mountainbiken"), L(
      "Familienfreundlicher Illradweg von Schruns bis Partenen (35,9 km) und die Silvretta-3-Seen-Tour ab St. Gallenkirch für Sportliche.",
      "The family-friendly Ill cycle path from Schruns to Partenen (35.9 km) and the Silvretta 3-lakes tour from St. Gallenkirch for the sporty.",
      "Het gezinsvriendelijke Ill-fietspad van Schruns tot Partenen (35,9 km) en de Silvretta-3-merentocht vanaf St. Gallenkirch voor sportievelingen."
    )],
    [L("Klettern", "Climbing", "Klimmen"), L(
      "Klettergarten und Übungsklettersteig Rifa zwischen Gaschurn und Partenen (mit Bushaltestelle) sowie der Klettersteig Kleinlitzner bei der Saarbrücker Hütte.",
      "The Rifa climbing garden and practice via ferrata between Gaschurn and Partenen (with its own bus stop) and the Kleinlitzner via ferrata near the Saarbrücker Hütte.",
      "Klimtuin en oefenklettersteig Rifa tussen Gaschurn en Partenen (met bushalte) en de klettersteig Kleinlitzner bij de Saarbrücker Hütte."
    )],
    [L("Familie", "Families", "Gezinnen"), L(
      "Alpenwelt Nova an der Bergstation Versettla (kostenlos, mit kinderwagentauglichem Themenweg), Schatzsuche in Garfrescha und die Muntafuner Gaglawege.",
      "Alpenwelt Nova at the Versettla top station (free, with a pushchair-friendly theme trail), the treasure hunt in Garfrescha and the Muntafuner Gagla trails.",
      "Alpenwelt Nova bij het bergstation Versettla (gratis, met kinderwagenvriendelijk themapad), de schattenjacht in Garfrescha en de Muntafuner Gaglawege."
    )],
    [L("Baden", "Swimming", "Zwemmen"), L(
      "Freizeitpark Mountain Beach in Gaschurn, Schwimmbad Partenen und das Allwetterbad Aquarena in St. Gallenkirch.",
      "The Mountain Beach leisure park in Gaschurn, the Partenen pool and the Aquarena all-weather pool in St. Gallenkirch.",
      "Recreatiepark Mountain Beach in Gaschurn, het zwembad van Partenen en het allweerbad Aquarena in St. Gallenkirch."
    )],
  ],
  infoTitle: L("Gut zu wissen", "Good to know", "Goed om te weten"),
  info: [
    [L("Gästekarte & WildPass", "Guest card & WildPass", "Gastenkaart & WildPass"), L(
      "Die Montafon-Gästekarte bekommst du bei deiner Unterkunft – mit Ermäßigungen z. B. für Bäder. Der Freizeit-WildPass (3–14 Tage) enthält alle Bergbahnen inkl. Vermunt- und Tafamuntbahn, Landbus und Montafonerbahn, Freibäder und Museen.",
      "You get the Montafon guest card from your accommodation – with discounts, e.g. for pools. The Freizeit-WildPass (3–14 days) includes all mountain railways incl. the Vermunt and Tafamunt cable cars, local buses and the Montafon railway, outdoor pools and museums.",
      "De Montafon-gastenkaart krijg je bij je accommodatie – met kortingen, bijv. voor zwembaden. De Freizeit-WildPass (3–14 dagen) omvat alle bergbanen incl. Vermunt- en Tafamuntbahn, streekbus en Montafonerbahn, openluchtbaden en musea."
    )],
    [L("Anreise", "Getting there", "Bereikbaarheid"), L(
      "Mit dem Auto von Bludenz bis Gaschurn rund 25 Minuten. Mit der Bahn bis Schruns, weiter mit dem Landbus (Linie 650) über St. Gallenkirch und Gaschurn bis Partenen.",
      "By car, about 25 minutes from Bludenz to Gaschurn. By train to Schruns, then by local bus (line 650) via St. Gallenkirch and Gaschurn to Partenen.",
      "Met de auto ongeveer 25 minuten van Bludenz naar Gaschurn. Met de trein tot Schruns, daarna met de streekbus (lijn 650) via St. Gallenkirch en Gaschurn naar Partenen."
    )],
  ],
  ctaTitle: L("Dein Urlaub im Hochmontafon", "Your holiday in the Hochmontafon", "Jouw vakantie in het Hochmontafon"),
  ctaStays: L("Unterkünfte ansehen", "View accommodations", "Accommodaties bekijken"),
  ctaFood: L("Essen & Trinken", "Eat & drink", "Eten & drinken"),
  ctaEvents: L("Veranstaltungen", "Events", "Evenementen"),
  updated: L(
    "Stand: November 2026 – Saison- und Öffnungszeiten können sich ändern; aktuelle Infos bei Montafon Tourismus und den Bergbahnen.",
    "As of November 2026 – season and opening times may change; current information from Montafon Tourismus and the mountain railways.",
    "Stand: november 2026 – seizoens- en openingstijden kunnen wijzigen; actuele informatie bij Montafon Tourismus en de bergbanen."
  ),
};

function regionPage({ c, lang, esc, icon, layout, seo }) {
  const t = (x) => (x && typeof x === "object" ? x[lang] || x.de : x);
  const card = (title, text, ic) =>
    `<div class="rg-card reveal">${ic ? `<div class="rg-ic">${icon(ic, { size: 20 })}</div>` : ""}<h3>${esc(t(title))}</h3><p>${esc(t(text))}</p></div>`;
  const R = REGION;
  const body = `
  <style>
    .rg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;margin-top:22px}
    .rg-card{background:#fff;border:1px solid rgba(0,0,0,.08);border-radius:16px;padding:20px}
    .rg-card h3{margin:0 0 6px;font-size:18px}
    .rg-card p{margin:0;color:#4b5a51;font-size:15px;line-height:1.55}
    .rg-card .rg-alt{color:#2f6e52;font-weight:600;font-size:13px;margin-bottom:4px}
    .rg-ic{width:36px;height:36px;border-radius:10px;background:#e9f2ed;color:#2f6e52;display:flex;align-items:center;justify-content:center;margin-bottom:10px}
    .rg-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px;margin:22px 0}
    .rg-fact{background:#2f6e52;color:#fff;border-radius:14px;padding:16px}
    .rg-fact b{display:block;font-size:26px;line-height:1.1}
    .rg-fact span{font-size:13px;opacity:.9}
    .rg-lead{max-width:70ch;font-size:17px;line-height:1.6}
    .rg-note{color:#6b776f;font-size:13px;margin-top:28px}
  </style>
  <section class="page-hero">
    <div class="container">
      <div class="eyebrow">${esc(t(R.eyebrow))}</div>
      <h1>${esc(t(R.title))}</h1>
      <p class="rg-lead" style="margin-top:14px">${esc(t(R.lead))}</p>
    </div>
  </section>
  <section class="section" style="padding-top:40px">
    <div class="container">
      <h2>${esc(t(R.placesTitle))}</h2>
      <div class="rg-grid">${R.places
        .map((p) => `<div class="rg-card reveal"><div class="rg-ic">${icon("map-pin", { size: 20 })}</div><div class="rg-alt">${esc(p.alt)}</div><h3>${esc(p.name)}</h3><p>${esc(t(p.text))}</p></div>`)
        .join("")}</div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <h2>${esc(t(R.skiTitle))}</h2>
      <div class="rg-facts">${R.skiFacts.map(([l, v]) => `<div class="rg-fact"><b>${esc(v)}</b><span>${esc(t(l))}</span></div>`).join("")}</div>
      <p class="rg-lead">${esc(t(R.skiText))}</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <h2>${esc(t(R.winterTitle))}</h2>
      <div class="rg-grid">${R.winter.map(([h, p]) => card(h, p, "snowflake")).join("")}</div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <h2>${esc(t(R.summerTitle))}</h2>
      <div class="rg-grid">${R.summer.map(([h, p]) => card(h, p, "sun")).join("")}</div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <h2>${esc(t(R.infoTitle))}</h2>
      <div class="rg-grid">${R.info.map(([h, p]) => card(h, p, "info")).join("")}</div>
      <div class="section-head" style="margin-top:36px">
        <h2>${esc(t(R.ctaTitle))}</h2>
        <div class="hero-actions">
          <a class="btn btn-primary" href="/unterkuenfte">${icon("bed-double")}${esc(t(R.ctaStays))}</a>
          <a class="btn btn-ghost" href="/gastronomie">${icon("utensils")}${esc(t(R.ctaFood))}</a>
          <a class="btn btn-ghost" href="/veranstaltungen">${icon("calendar-days")}${esc(t(R.ctaEvents))}</a>
        </div>
      </div>
      <p class="rg-note">${esc(t(R.updated))}</p>
    </div>
  </section>`;
  return layout({ title: t(R.metaTitle), active: "/hochmontafon", body, content: c, seo });
}

function regionJsonLd(abs, lang) {
  const t = (x) => x[lang] || x.de;
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: t(REGION.title),
    description: t(REGION.metaDesc),
    url: abs,
    containedInPlace: { "@type": "AdministrativeArea", name: "Montafon, Vorarlberg, Österreich" },
    includesAttraction: [
      ...REGION.places.map((p) => ({ "@type": "Place", name: p.name })),
      { "@type": "SkiResort", name: "Silvretta Montafon" },
      { "@type": "TouristAttraction", name: "Bielerhöhe & Silvretta-Stausee" },
      { "@type": "TouristAttraction", name: "Wiegensee" },
    ],
  };
}

module.exports = { REGION, regionPage, regionJsonLd };
