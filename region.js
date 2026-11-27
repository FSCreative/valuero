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
  hero: {
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Silvretta-Stausee03.jpg/1920px-Silvretta-Stausee03.jpg",
    credit: ["Nikater", L("gemeinfrei", "public domain", "publiek domein"), "https://commons.wikimedia.org/wiki/File:Silvretta-Stausee03.jpg"],
    caption: L("Silvretta-Stausee auf der Bielerhöhe", "Silvretta reservoir on the Bielerhöhe", "Silvretta-stuwmeer op de Bielerhöhe"),
  },
  chips: [
    ["4", L("Orte", "villages", "dorpen")],
    ["140 km", L("Pisten", "of slopes", "pistes")],
    ["3.312 m", L("Piz Buin", "Piz Buin", "Piz Buin")],
    ["1.051 m", L("Partenen", "Partenen", "Partenen")],
  ],
  nav: [["orte", L("Orte", "Villages", "Dorpen")], ["ski", L("Skigebiet", "Ski area", "Skigebied")], ["saison", L("Winter & Sommer", "Winter & summer", "Winter & zomer")], ["wissen", L("Gut zu wissen", "Good to know", "Goed om te weten")]],
  valleyHint: L("Tippe auf einen Ort – das Tal führt von Partenen (hinten) bis St. Gallenkirch.", "Tap a village – the valley runs from Partenen (inner end) to St. Gallenkirch.", "Tik op een dorp – het dal loopt van Partenen (achterin) tot St. Gallenkirch."),
  seasonWinter: L("Winter", "Winter", "Winter"),
  seasonSummer: L("Sommer", "Summer", "Zomer"),
  creditsTitle: L("Bildnachweis", "Photo credits", "Fotoverantwoording"),
  lead: L(
    "Von Partenen am Fuß der Silvretta bis St. Gallenkirch: der hinterste Teil des Montafons – mit dem Skigebiet Silvretta Montafon, Dreitausendern rund um den Piz Buin und Wegen für jede Jahreszeit.",
    "From Partenen at the foot of the Silvretta to St. Gallenkirch: the innermost part of the Montafon – with the Silvretta Montafon ski area, 3,000-metre peaks around the Piz Buin and trails for every season.",
    "Van Partenen aan de voet van de Silvretta tot St. Gallenkirch: het achterste deel van het Montafon – met skigebied Silvretta Montafon, drieduizenders rond de Piz Buin en paden voor elk seizoen."
  ),
  placesTitle: L("Die Orte", "The villages", "De dorpen"),
  places: [
    {
      name: "Partenen", alt: "1.051 m", m: 1051,
      church: L("Kuratienkirche hl. Martin (1729)", "St. Martin's church (1729)", "Kerk van de H. Martinus (1729)"),
      photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Kuratienkirche_hl._Martin%2C_Partenen_91.JPG/1280px-Kuratienkirche_hl._Martin%2C_Partenen_91.JPG",
      credit: ["Friedrich Böhringer", "CC BY-SA 3.0 AT", "https://commons.wikimedia.org/wiki/File:Kuratienkirche_hl._Martin,_Partenen_91.JPG"],
      text: L(
        "Letzte Dauersiedlung vor der Bielerhöhe und Tor zur Silvretta. Hier starten Vermunt- und Tafamuntbahn; im Gemeindegebiet liegt der Piz Buin (3.312 m), der höchste Berg Vorarlbergs.",
        "The last permanent settlement before the Bielerhöhe and gateway to the Silvretta. The Vermunt and Tafamunt cable cars start here; the Piz Buin (3,312 m), Vorarlberg's highest mountain, lies within the municipality.",
        "De laatste permanent bewoonde plaats voor de Bielerhöhe en de poort naar de Silvretta. Hier vertrekken de Vermunt- en Tafamuntbahn; in de gemeente ligt de Piz Buin (3.312 m), de hoogste berg van Vorarlberg."
      ),
    },
    {
      name: "Gaschurn", alt: "979 m", m: 979,
      church: L("Pfarrkirche St. Michael (1869)", "St. Michael's parish church (1869)", "Parochiekerk St. Michael (1869)"),
      photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/HlMichaelGaschurn1.jpg/1280px-HlMichaelGaschurn1.jpg",
      credit: ["Friedrich Böhringer", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:HlMichaelGaschurn1.jpg"],
      text: L(
        "Zertifiziertes Wanderdorf mit der Pfarrkirche St. Michael, der Kapelle Maria Schnee (1637) und dem Alpin- und Tourismusmuseum im alten Frühmesshaus. Die Versettla Bahn führt direkt ins Skigebiet. Gaschurn (mit Partenen) ist mit 176,8 km² die flächengrößte Gemeinde Vorarlbergs.",
        "A certified hiking village with St. Michael's parish church, the Maria Schnee chapel (1637) and the Alpine and Tourism Museum in the old Frühmesshaus. The Versettla gondola leads straight into the ski area. Covering 176.8 km², Gaschurn (with Partenen) is Vorarlberg's largest municipality by area.",
        "Gecertificeerd wandeldorp met de parochiekerk St. Michael, de kapel Maria Schnee (1637) en het Alpine en Toerismemuseum in het oude Frühmesshaus. De Versettla Bahn brengt je direct naar het skigebied. Met 176,8 km² is Gaschurn (met Partenen) qua oppervlakte de grootste gemeente van Vorarlberg."
      ),
    },
    {
      name: "Gortipohl", alt: "950 m", m: 950,
      church: L("Kuratienkirche hl. Nikolaus", "St. Nicholas' church", "Kerk van de H. Nicolaas"),
      photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Montafon_032_Gortipohl_Kirche_%28fcm%29.jpg/1280px-Montafon_032_Gortipohl_Kirche_%28fcm%29.jpg",
      credit: ["Frank C. Müller", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Montafon_032_Gortipohl_Kirche_(fcm).jpg"],
      text: L(
        "Ruhiger Ortsteil von St. Gallenkirch mit der Kuratienkirche hl. Nikolaus und dem Wasserfall des Balbierbachs – ideal für Gäste, die es gemütlich mögen.",
        "A quiet district of St. Gallenkirch with St. Nicholas' church and the Balbierbach waterfall – ideal for guests who like it peaceful.",
        "Rustig dorpsdeel van St. Gallenkirch met de kerk van de H. Nicolaas en de waterval van de Balbierbach – ideaal voor gasten die van rust houden."
      ),
    },
    {
      name: "St. Gallenkirch", alt: "878 m", m: 878,
      church: L("Pfarrkirche St. Gallus", "St. Gallus' parish church", "Parochiekerk St. Gallus"),
      photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/St_Gallenkirch_Kirche.jpg/1280px-St_Gallenkirch_Kirche.jpg",
      credit: ["Schlaier", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:St_Gallenkirch_Kirche.jpg"],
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

function regionPage({ c, lang, esc, icon, layout, seo, pimg }) {
  const t = (x) => (x && typeof x === "object" && !Array.isArray(x) ? x[lang] || x.de : x);
  const R = REGION;
  const card = (title, text, ic) =>
    `<div class="rg-card">${ic ? `<div class="rg-ic">${icon(ic, { size: 20 })}</div>` : ""}<h3>${esc(t(title))}</h3><p>${esc(t(text))}</p></div>`;
  const credit = (cr) => `<a href="${esc(cr[2])}" rel="nofollow noopener" target="_blank">${esc(cr[0])}</a>, ${esc(t(cr[1]))}`;
  const maxM = 1100, minM = 850;
  const month = new Date().getMonth() + 1;
  const winterNow = month >= 11 || month <= 4;
  const places = R.places;
  const body = `
  <style>
    .rg-hero{position:relative;min-height:min(78vh,640px);display:flex;align-items:flex-end;color:#fff;background:#203a2d center/cover no-repeat;margin-top:-1px}
    .rg-hero::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,20,14,.15) 0%,rgba(10,20,14,.25) 40%,rgba(10,20,14,.82) 100%)}
    .rg-hero .container{position:relative;padding-top:120px;padding-bottom:46px}
    .rg-hero h1{color:#fff;font-size:clamp(38px,6vw,68px);line-height:1.02;margin:6px 0 14px}
    .rg-hero .eyebrow{color:#cfe3d7}
    .rg-hero p{max-width:62ch;font-size:clamp(16px,1.6vw,19px);line-height:1.6;color:#eef4f0;margin:0}
    .rg-chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
    .rg-chip{background:rgba(255,255,255,.14);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:8px 14px;font-size:14px}
    .rg-chip b{font-size:16px;margin-right:6px}
    .rg-cap{position:absolute;right:14px;bottom:10px;font-size:11px;color:rgba(255,255,255,.75);z-index:1}
    .rg-cap a{color:inherit}
    .rg-nav{position:sticky;top:62px;z-index:20;background:rgba(246,244,238,.92);backdrop-filter:blur(8px);border-bottom:1px solid rgba(0,0,0,.06)}
    .rg-nav .container{display:flex;gap:8px;overflow-x:auto;padding-top:10px;padding-bottom:10px;scrollbar-width:none}
    .rg-nav a{flex:0 0 auto;padding:8px 14px;border-radius:999px;font-size:14px;font-weight:600;color:#2f4a3c;background:#fff;border:1px solid rgba(0,0,0,.08);text-decoration:none}
    .rg-nav a.on{background:#2f6e52;color:#fff;border-color:#2f6e52}
    .rg-sec{scroll-margin-top:130px}
    .rg-valley{position:relative;margin:26px 0 8px;padding:34px 8px 6px}
    .rg-line{position:absolute;left:6%;right:6%;top:60px;height:4px;border-radius:4px;background:linear-gradient(90deg,#9cc3ad,#2f6e52)}
    .rg-stops{position:relative;display:flex;justify-content:space-between;gap:6px}
    .rg-stop{flex:1;background:none;border:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;font:inherit;color:#2f4a3c;padding:0}
    .rg-dot{width:22px;height:22px;border-radius:50%;background:#fff;border:4px solid #2f6e52;transition:transform .2s,background .2s;box-shadow:0 2px 8px rgba(0,0,0,.12)}
    .rg-stop .rg-n{font-weight:700;font-size:15px}
    .rg-stop .rg-m{font-size:12px;color:#6b776f}
    .rg-stop:hover .rg-dot,.rg-stop:focus-visible .rg-dot{transform:scale(1.15)}
    .rg-stop[aria-selected="true"] .rg-dot{background:#2f6e52;transform:scale(1.3)}
    .rg-stop[aria-selected="true"] .rg-n{color:#2f6e52}
    .rg-hint{text-align:center;color:#6b776f;font-size:13px;margin:6px 0 18px}
    .rg-panel{display:grid;grid-template-columns:1.1fr 1fr;gap:0;background:#fff;border-radius:22px;overflow:hidden;border:1px solid rgba(0,0,0,.07);box-shadow:0 24px 60px -32px rgba(20,40,30,.35);margin-bottom:18px}
    .rg-panel figure{margin:0;position:relative;min-height:340px;background:#dfe9e3 center/cover no-repeat}
    .rg-panel figcaption{position:absolute;left:0;right:0;bottom:0;padding:26px 16px 10px;background:linear-gradient(180deg,transparent,rgba(0,0,0,.6));color:#fff;font-size:13px}
    .rg-panel figcaption small{display:block;opacity:.75;font-size:11px;margin-top:2px}
    .rg-panel figcaption a{color:inherit}
    .rg-panel .rg-txt{padding:30px 30px 32px;display:flex;flex-direction:column;justify-content:center}
    .rg-panel .rg-alt{color:#2f6e52;font-weight:700;font-size:13px;letter-spacing:.04em;text-transform:uppercase}
    .rg-panel h3{font-size:32px;margin:4px 0 12px}
    .rg-panel p{color:#4b5a51;font-size:16px;line-height:1.65;margin:0}
    .js-rg .rg-panel[hidden]{display:none}
    .rg-panel.in{animation:rgIn .35s ease}
    @keyframes rgIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
    .rg-facts{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:22px 0}
    .rg-fact{background:linear-gradient(150deg,#3a8763,#24553f);color:#fff;border-radius:18px;padding:20px}
    .rg-fact b{display:block;font-size:34px;line-height:1.05;font-variant-numeric:tabular-nums}
    .rg-fact span{font-size:13px;opacity:.9}
    .rg-lead{max-width:72ch;font-size:17px;line-height:1.65;color:#3d4a42}
    .rg-toggle{display:inline-flex;background:#e7ece8;border-radius:999px;padding:4px;margin:16px 0 4px}
    .rg-toggle button{border:0;background:none;font:inherit;font-weight:700;font-size:15px;padding:10px 22px;border-radius:999px;cursor:pointer;color:#2f4a3c;display:inline-flex;gap:8px;align-items:center}
    .rg-toggle button[aria-pressed="true"]{background:#fff;color:#2f6e52;box-shadow:0 4px 14px -6px rgba(0,0,0,.25)}
    .rg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px;margin-top:20px}
    .rg-card{background:#fff;border:1px solid rgba(0,0,0,.07);border-radius:18px;padding:22px;transition:transform .2s,box-shadow .2s}
    .rg-card:hover{transform:translateY(-3px);box-shadow:0 18px 40px -24px rgba(20,40,30,.4)}
    .rg-card h3{margin:0 0 6px;font-size:18px}
    .rg-card p{margin:0;color:#4b5a51;font-size:15px;line-height:1.55}
    .rg-ic{width:40px;height:40px;border-radius:12px;background:#e9f2ed;color:#2f6e52;display:flex;align-items:center;justify-content:center;margin-bottom:12px}
    .rg-season.winter .rg-ic{background:#e6eef7;color:#2f5f8a}
    .js-rg .rg-season[hidden]{display:none}
    .rg-acc{background:#fff;border:1px solid rgba(0,0,0,.07);border-radius:16px;margin-top:12px;overflow:hidden}
    .rg-acc summary{cursor:pointer;list-style:none;padding:18px 20px;font-weight:700;font-size:17px;display:flex;justify-content:space-between;align-items:center}
    .rg-acc summary::-webkit-details-marker{display:none}
    .rg-acc summary::after{content:"+";font-size:22px;color:#2f6e52;transition:transform .2s}
    .rg-acc[open] summary::after{transform:rotate(45deg)}
    .rg-acc p{margin:0;padding:0 20px 20px;color:#4b5a51;line-height:1.6}
    .rg-cta{margin-top:38px;border-radius:22px;padding:30px;background:linear-gradient(140deg,#2f6e52,#1d4332);color:#fff}
    .rg-cta h2{color:#fff;margin:0 0 14px}
    .rg-cta .btn-ghost{color:#fff;border-color:rgba(255,255,255,.5)}
    .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
    .rg-note{color:#6b776f;font-size:13px;margin-top:24px;line-height:1.6}
    .rg-note a{color:inherit}
    @media(max-width:820px){.rg-panel{grid-template-columns:1fr}.rg-panel figure{min-height:240px}.rg-facts{grid-template-columns:1fr 1fr}.rg-panel h3{font-size:26px}.rg-panel .rg-txt{padding:22px}}
    @media(max-width:480px){.rg-stop .rg-n{font-size:13px}.rg-stop .rg-m{font-size:11px}.rg-line{top:58px}}
    @media(prefers-reduced-motion:reduce){.rg-panel.in{animation:none}.rg-card,.rg-dot{transition:none}}
  </style>
  <section class="rg-hero" style="background-image:url('${esc(pimg(R.hero.photo))}')">
    <div class="container">
      <div class="eyebrow">${esc(t(R.eyebrow))}</div>
      <h1>${esc(t(R.title))}</h1>
      <p>${esc(t(R.lead))}</p>
      <div class="rg-chips">${R.chips.map(([v, l]) => `<span class="rg-chip"><b>${esc(v)}</b>${esc(t(l))}</span>`).join("")}</div>
    </div>
    <span class="rg-cap">${esc(t(R.hero.caption))} · ${credit(R.hero.credit)}</span>
  </section>
  <nav class="rg-nav" aria-label="${esc(t(R.title))}"><div class="container">${R.nav.map(([id, l]) => `<a href="#${id}" data-rg-nav="${id}">${esc(t(l))}</a>`).join("")}</div></nav>

  <section class="section rg-sec" id="orte" style="padding-top:44px">
    <div class="container">
      <h2>${esc(t(R.placesTitle))}</h2>
      <div class="rg-valley">
        <div class="rg-line" aria-hidden="true"></div>
        <div class="rg-stops" role="tablist">${places
          .map((p, i) => `<button class="rg-stop" role="tab" id="rg-tab-${i}" aria-controls="rg-place-${i}" aria-selected="${i === 0}" data-rg-place="${i}"><span class="rg-dot"></span><span class="rg-n">${esc(p.name)}</span><span class="rg-m">${esc(p.alt)}</span></button>`)
          .join("")}</div>
      </div>
      <p class="rg-hint">${esc(t(R.valleyHint))}</p>
      ${places
        .map(
          (p, i) => `<article class="rg-panel" id="rg-place-${i}" role="tabpanel" aria-labelledby="rg-tab-${i}"${i ? " hidden" : ""}>
        <figure style="background-image:url('${esc(pimg(p.photo))}')" role="img" aria-label="${esc(t(p.church))}, ${esc(p.name)}"><figcaption>${esc(t(p.church))}<small>${credit(p.credit)}</small></figcaption></figure>
        <div class="rg-txt"><div class="rg-alt">${esc(p.alt)}</div><h3>${esc(p.name)}</h3><p>${esc(t(p.text))}</p></div>
      </article>`
        )
        .join("")}
    </div>
  </section>

  <section class="section rg-sec" id="ski">
    <div class="container">
      <h2>${esc(t(R.skiTitle))}</h2>
      <div class="rg-facts">${R.skiFacts
        .map(([l, v]) => `<div class="rg-fact"><b data-rg-count="${esc(v)}">${esc(v)}</b><span>${esc(t(l))}</span></div>`)
        .join("")}</div>
      <p class="rg-lead">${esc(t(R.skiText))}</p>
    </div>
  </section>

  <section class="section rg-sec" id="saison">
    <div class="container">
      <h2>${esc(t(R.winterTitle))} · ${esc(t(R.summerTitle))}</h2>
      <div class="rg-toggle" role="group">
        <button type="button" data-rg-season="winter" aria-pressed="${winterNow}">${icon("snowflake", { size: 18 })}${esc(t(R.seasonWinter))}</button>
        <button type="button" data-rg-season="summer" aria-pressed="${!winterNow}">${icon("sun", { size: 18 })}${esc(t(R.seasonSummer))}</button>
      </div>
      <div class="rg-season winter" data-season="winter"${winterNow ? "" : " hidden"}>
        <h3 class="sr-only">${esc(t(R.winterTitle))}</h3>
        <div class="rg-grid">${R.winter.map(([h, p]) => card(h, p, "snowflake")).join("")}</div>
      </div>
      <div class="rg-season summer" data-season="summer"${winterNow ? " hidden" : ""}>
        <h3 class="sr-only">${esc(t(R.summerTitle))}</h3>
        <div class="rg-grid">${R.summer.map(([h, p]) => card(h, p, "sun")).join("")}</div>
      </div>
    </div>
  </section>

  <section class="section rg-sec" id="wissen">
    <div class="container">
      <h2>${esc(t(R.infoTitle))}</h2>
      ${R.info.map(([h, p], i) => `<details class="rg-acc"${i === 0 ? " open" : ""}><summary>${esc(t(h))}</summary><p>${esc(t(p))}</p></details>`).join("")}
      <div class="rg-cta">
        <h2>${esc(t(R.ctaTitle))}</h2>
        <div class="hero-actions">
          <a class="btn btn-primary" href="/unterkuenfte">${icon("bed-double")}${esc(t(R.ctaStays))}</a>
          <a class="btn btn-ghost" href="/gastronomie">${icon("utensils")}${esc(t(R.ctaFood))}</a>
          <a class="btn btn-ghost" href="/veranstaltungen">${icon("calendar-days")}${esc(t(R.ctaEvents))}</a>
        </div>
      </div>
      <p class="rg-note">${esc(t(R.updated))}<br>${esc(t(R.creditsTitle))}: ${[R.hero, ...places].map((x) => credit(x.credit)).join(" · ")} (Wikimedia Commons)</p>
    </div>
  </section>
  <script>
  (function(){
    document.documentElement.classList.add("js-rg");
    var stops=[].slice.call(document.querySelectorAll("[data-rg-place]"));
    function show(i,focus){stops.forEach(function(b,j){var on=j===i;b.setAttribute("aria-selected",on);b.tabIndex=on?0:-1;var p=document.getElementById("rg-place-"+j);if(on){p.hidden=false;p.classList.remove("in");void p.offsetWidth;p.classList.add("in")}else p.hidden=true});if(focus)stops[i].focus()}
    stops.forEach(function(b,i){b.addEventListener("click",function(){show(i)});b.addEventListener("keydown",function(e){if(e.key==="ArrowRight")show((i+1)%stops.length,true);if(e.key==="ArrowLeft")show((i+stops.length-1)%stops.length,true)})});
    var sb=[].slice.call(document.querySelectorAll("[data-rg-season]"));
    sb.forEach(function(b){b.addEventListener("click",function(){var s=b.getAttribute("data-rg-season");sb.forEach(function(x){x.setAttribute("aria-pressed",x===b)});[].forEach.call(document.querySelectorAll("[data-season]"),function(g){g.hidden=g.getAttribute("data-season")!==s})})});
    var nums=[].slice.call(document.querySelectorAll("[data-rg-count]"));
    if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
      var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var raw=e.target.getAttribute("data-rg-count"),m=raw.match(/^([\d.]+)(.*)$/);if(!m)return;var end=parseFloat(m[1].replace(/\./g,"")),suf=m[2],t0=null;function f(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/1100),v=Math.round(end*(1-Math.pow(1-k,3)));e.target.textContent=(end>=1000?v.toLocaleString("de-AT"):v)+suf;if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)})},{threshold:.4});
      nums.forEach(function(n){io.observe(n)});
    }
    var links=[].slice.call(document.querySelectorAll("[data-rg-nav]"));
    if("IntersectionObserver" in window){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle("on",a.getAttribute("data-rg-nav")===e.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});["orte","ski","saison","wissen"].forEach(function(id){var el=document.getElementById(id);if(el)so.observe(el)})}
  })();
  </script>`;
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
