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
  placesHead: L("Vier Orte, ein Tal.", "Four villages, one valley.", "Vier dorpen, één dal."),
  placesSub: L("Vom hintersten Dorf am Fuß der Silvretta bis zur Drehscheibe zwischen Silvretta und Verwall – jeder Ort mit eigenem Charakter und seiner Kirche als Mittelpunkt.", "From the innermost village at the foot of the Silvretta to the hub between the Silvretta and the Verwall – each village with its own character and its church at the centre.", "Van het achterste dorp aan de voet van de Silvretta tot de draaischijf tussen Silvretta en Verwall – elk dorp met een eigen karakter en zijn kerk als middelpunt."),
  seasonHead: L("Zwei Jahreszeiten, unzählige Möglichkeiten.", "Two seasons, countless possibilities.", "Twee seizoenen, ontelbare mogelijkheden."),
  infoSub: L("Alles Praktische für deinen Aufenthalt – kurz und kompakt.", "Everything practical for your stay – short and to the point.", "Alles praktisch voor je verblijf – kort en bondig."),
  scroll: L("Entdecken", "Explore", "Ontdekken"),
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
  skiPhoto: { u: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Skigebiet_Silvretta_Montafon_-_panoramio_%282%29.jpg/1920px-Skigebiet_Silvretta_Montafon_-_panoramio_%282%29.jpg", c: ["qwesy", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Skigebiet_Silvretta_Montafon_-_panoramio_(2).jpg"] },
  ctaPhoto: { u: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Gaschurn_Panorama.jpg/1920px-Gaschurn_Panorama.jpg", c: ["Friedrich Böhringer", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Gaschurn_Panorama.jpg"] },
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
    ), { u: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Au_Langlaufen.JPG/1280px-Au_Langlaufen.JPG", c: ["Friedrich Böhringer", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Au_Langlaufen.JPG"] }],
    [L("Rodeln", "Tobogganing", "Rodelen"), L(
      "Nachtrodelbahn Garfrescha: 5,5 km, beleuchtet, ab Mitte Dezember dienstags, donnerstags und samstags – Rodelverleih an der Talstation.",
      "Garfrescha night toboggan run: 5.5 km, floodlit, from mid-December on Tuesdays, Thursdays and Saturdays – toboggan hire at the valley station.",
      "Nachtrodelbaan Garfrescha: 5,5 km, verlicht, vanaf half december op dinsdag, donderdag en zaterdag – rodelverhuur bij het dalstation."
    ), { u: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Rodelbahn_Fraxern.JPG/1280px-Rodelbahn_Fraxern.JPG", c: ["Friedrich Böhringer", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Rodelbahn_Fraxern.JPG"] }],
    [L("Winterwandern & Schneeschuh", "Winter hiking & snowshoeing", "Winterwandelen & sneeuwschoenwandelen"), L(
      "Valisera-Weg, Themenweg „Vier Barga“ ab der Bergstation Versettla, Badmunt-Runde in St. Gallenkirch und die Schneeschuhroute Freda.",
      "The Valisera trail, the “Vier Barga” theme trail from the Versettla top station, the Badmunt loop in St. Gallenkirch and the Freda snowshoe route.",
      "De Valisera-Weg, het themapad „Vier Barga“ vanaf het bergstation Versettla, de Badmunt-ronde in St. Gallenkirch en de sneeuwschoenroute Freda."
    ), { u: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Skigebiet_Silvretta_Montafon_-_panoramio_%283%29.jpg/1280px-Skigebiet_Silvretta_Montafon_-_panoramio_%283%29.jpg", c: ["qwesy", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Skigebiet_Silvretta_Montafon_-_panoramio_(3).jpg"] }],
    [L("Skitouren & Freeride", "Ski touring & freeride", "Toerskiën & freeride"), L(
      "In der Silvretta rund um die Bielerhöhe bis in den 3.000er-Bereich, z. B. zur Saarbrücker Hütte; markierte Freeride-Routen im Skigebiet.",
      "In the Silvretta around the Bielerhöhe up to around 3,000 m, e.g. to the Saarbrücker Hütte; marked freeride routes in the ski area.",
      "In de Silvretta rond de Bielerhöhe tot rond 3.000 m, bijv. naar de Saarbrücker Hütte; gemarkeerde freeride-routes in het skigebied."
    ), { u: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Gipfelkreuz_Silvrettahorn_hinter_stehendem_Stein_%28etwa_3205_m%29%2C_Schneeglocke_links_hinten.jpg/1280px-Gipfelkreuz_Silvrettahorn_hinter_stehendem_Stein_%28etwa_3205_m%29%2C_Schneeglocke_links_hinten.jpg", c: ["32 Fuß-Freak", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Gipfelkreuz_Silvrettahorn_hinter_stehendem_Stein_(etwa_3205_m),_Schneeglocke_links_hinten.jpg"] }],
    [L("Mountaincarts", "Mountain carts", "Mountaincarts"), L(
      "Seit dem Winter 2025/26 an der Talstation der Versettla Bahn in Gaschurn.",
      "Since winter 2025/26 at the valley station of the Versettla gondola in Gaschurn.",
      "Sinds de winter van 2025/26 bij het dalstation van de Versettla Bahn in Gaschurn."
    ), { u: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/VersettlabahnTalstation.jpg/1280px-VersettlabahnTalstation.jpg", c: ["Friedrich Böhringer", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:VersettlabahnTalstation.jpg"] }],
  ],
  summerTitle: L("Sommer im Hochmontafon", "Summer in the Hochmontafon", "Zomer in het Hochmontafon"),
  summer: [
    [L("Wandern & Hütten", "Hiking & huts", "Wandelen & hutten"), L(
      "Mit der Tafamuntbahn zum Wiegensee (Europaschutzgebiet) oder zur Neuen Heilbronner Hütte; in der Silvretta Madlenerhaus, Wiesbadener Hütte und Saarbrücker Hütte, von Gaschurn durchs Garneratal zur Tübinger Hütte.",
      "Take the Tafamunt cable car to the Wiegensee (a European protected area) or the Neue Heilbronner Hütte; in the Silvretta the Madlenerhaus, Wiesbadener Hütte and Saarbrücker Hütte, and from Gaschurn through the Garnera valley to the Tübinger Hütte.",
      "Met de Tafamuntbahn naar de Wiegensee (Europees beschermd gebied) of de Neue Heilbronner Hütte; in de Silvretta het Madlenerhaus, de Wiesbadener Hütte en de Saarbrücker Hütte, en vanuit Gaschurn door het Garneradal naar de Tübinger Hütte."
    ), { u: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Wiegensee_01.jpg/1280px-Wiegensee_01.jpg", c: ["Reinhard Müller", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Wiegensee_01.jpg"] }],
    [L("Bielerhöhe & Silvretta-Stausee", "Bielerhöhe & Silvretta reservoir", "Bielerhöhe & Silvretta-stuwmeer"), L(
      "Auf 2.030 m, erreichbar mit Vermuntbahn und Tunnelbus. Wichtig: Die Silvretta-Hochalpenstraße ist auf Vorarlberger Seite gesperrt (Wiedereröffnung voraussichtlich 2029/30).",
      "At 2,030 m, reached by the Vermunt cable car and tunnel bus. Please note: the Silvretta High Alpine Road is closed on the Vorarlberg side (expected to reopen 2029/30).",
      "Op 2.030 m, bereikbaar met de Vermuntbahn en tunnelbus. Let op: de Silvretta-Hochalpenstraße is aan Vorarlbergse kant afgesloten (heropening naar verwachting 2029/30)."
    ), { u: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Silvretta_Stausee_Bielerh%C3%B6he_Panorama.jpg/1280px-Silvretta_Stausee_Bielerh%C3%B6he_Panorama.jpg", c: ["Friedrich Böhringer", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Silvretta_Stausee_Bielerhöhe_Panorama.jpg"] }],
    [L("Radfahren & Mountainbike", "Cycling & mountain biking", "Fietsen & mountainbiken"), L(
      "Familienfreundlicher Illradweg von Schruns bis Partenen (35,9 km) und die Silvretta-3-Seen-Tour ab St. Gallenkirch für Sportliche.",
      "The family-friendly Ill cycle path from Schruns to Partenen (35.9 km) and the Silvretta 3-lakes tour from St. Gallenkirch for the sporty.",
      "Het gezinsvriendelijke Ill-fietspad van Schruns tot Partenen (35,9 km) en de Silvretta-3-merentocht vanaf St. Gallenkirch voor sportievelingen."
    ), { u: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Silvretta-Stausee.Abfluss-Rohrleitung.JPG/1280px-Silvretta-Stausee.Abfluss-Rohrleitung.JPG", c: ["Dieter Komendera", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Silvretta-Stausee.Abfluss-Rohrleitung.JPG"] }],
    [L("Klettern", "Climbing", "Klimmen"), L(
      "Klettergarten und Übungsklettersteig Rifa zwischen Gaschurn und Partenen (mit Bushaltestelle) sowie der Klettersteig Kleinlitzner bei der Saarbrücker Hütte.",
      "The Rifa climbing garden and practice via ferrata between Gaschurn and Partenen (with its own bus stop) and the Kleinlitzner via ferrata near the Saarbrücker Hütte.",
      "Klimtuin en oefenklettersteig Rifa tussen Gaschurn en Partenen (met bushalte) en de klettersteig Kleinlitzner bij de Saarbrücker Hütte."
    ), { u: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Mindelheimer_Klettersteig_Leiterbruecke.JPG/1280px-Mindelheimer_Klettersteig_Leiterbruecke.JPG", c: ["Kauk0r", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Mindelheimer_Klettersteig_Leiterbruecke.JPG"] }],
    [L("Familie", "Families", "Gezinnen"), L(
      "Alpenwelt Nova an der Bergstation Versettla (kostenlos, mit kinderwagentauglichem Themenweg), Schatzsuche in Garfrescha und die Muntafuner Gaglawege.",
      "Alpenwelt Nova at the Versettla top station (free, with a pushchair-friendly theme trail), the treasure hunt in Garfrescha and the Muntafuner Gagla trails.",
      "Alpenwelt Nova bij het bergstation Versettla (gratis, met kinderwagenvriendelijk themapad), de schattenjacht in Garfrescha en de Muntafuner Gaglawege."
    ), { u: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Kopie_von_Gaschurn_edit.jpg/1280px-Kopie_von_Gaschurn_edit.jpg", c: ["Friedrich Böhringer", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Kopie_von_Gaschurn_edit.jpg"] }],
    [L("Baden", "Swimming", "Zwemmen"), L(
      "Freizeitpark Mountain Beach in Gaschurn, Schwimmbad Partenen und das Allwetterbad Aquarena in St. Gallenkirch.",
      "The Mountain Beach leisure park in Gaschurn, the Partenen pool and the Aquarena all-weather pool in St. Gallenkirch.",
      "Recreatiepark Mountain Beach in Gaschurn, het zwembad van Partenen en het allweerbad Aquarena in St. Gallenkirch."
    ), { u: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Gaschurn_Mountain_Beach_Schr%C3%A4gluftbild_NO.jpg/1280px-Gaschurn_Mountain_Beach_Schr%C3%A4gluftbild_NO.jpg", c: ["Herbert Heim", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Gaschurn_Mountain_Beach_Schrägluftbild_NO.jpg"] }],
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
  const credit = (cr) => `<a href="${esc(cr[2])}" rel="nofollow noopener" target="_blank">${esc(cr[0])}</a>, ${esc(t(cr[1]))}`;
  const month = new Date().getMonth() + 1;
  const winterNow = month >= 11 || month <= 4;
  const places = R.places;
  // Höhenprofil: x von links (Partenen, hinterstes Dorf) nach rechts, y aus der Seehöhe
  const xs = [8, 37, 63, 92];
  const yOf = (m) => 22 + ((1060 - m) / (1060 - 870)) * 46; // 22..68 (Prozent der Höhe)
  const pts = places.map((p, i) => [xs[i], yOf(p.m)]);
  const path = (() => {
    let d = `M0,${pts[0][1] - 6} C4,${pts[0][1] - 3} 5,${pts[0][1]} ${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      const mx = (x0 + x1) / 2;
      d += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}`;
    }
    return d + ` C96,${pts[3][1] + 1} 98,${pts[3][1] + 2} 100,${pts[3][1] + 3}`;
  })();
  const sCard = (it, ic) => {
    const [h, p, ph] = it;
    return `<article class="rg-sc" data-rg-reveal>
      <div class="rg-sc-img">${ph ? `<div class="rg-sc-ph" style="background-image:url('${esc(pimg(ph.u))}')" role="img" aria-label="${esc(t(h))}"></div><span class="rg-sc-cr">${credit(ph.c)}</span>` : `<div class="rg-sc-ph rg-sc-none">${icon(ic, { size: 34 })}</div>`}</div>
      <div class="rg-sc-body"><h3>${esc(t(h))}</h3><p>${esc(t(p))}</p></div>
    </article>`;
  };
  const allCredits = [R.hero, ...places, R.skiPhoto, R.ctaPhoto, ...R.winter.map((w) => w[2]), ...R.summer.map((w) => w[2])].filter((x) => x && (x.credit || x.c));
  const body = `
  <style>
    .rg{--rg-ink:#141b16;--rg-deep:#10231a;--rg-acc:var(--accent,#1f6a49);--rg-gold:var(--gold,#c2a05c);--rg-muted:#5f6b64;--rg-line:#e2dccf}
    .rg-kick{display:flex;align-items:center;gap:12px;font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--rg-gold)}
    .rg-kick::before{content:"";width:34px;height:1px;background:currentColor}
    /* HERO */
    .rg-hero{position:relative;height:calc(100svh - 74px);min-height:560px;max-height:920px;overflow:hidden;color:#fff;background:var(--rg-deep)}
    .rg-hero-img{position:absolute;inset:-2%;background:center/cover no-repeat;animation:rgKen 26s ease-in-out infinite alternate;will-change:transform}
    @keyframes rgKen{from{transform:scale(1.02) translate3d(0,0,0)}to{transform:scale(1.1) translate3d(-1.5%,-1%,0)}}
    .rg-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,16,11,.35) 0%,rgba(8,16,11,.05) 30%,rgba(8,16,11,.35) 60%,rgba(8,16,11,.9) 100%)}
    .rg-hero .container{position:relative;z-index:2;height:100%;display:flex;flex-direction:column;justify-content:flex-end;padding-bottom:54px}
    .rg-hero h1{color:#fff;font-size:clamp(52px,9vw,124px);line-height:.92;letter-spacing:-.025em;margin:18px 0 22px;font-weight:600}
    .rg-hero h1 em{font-style:italic;font-weight:400;color:#e9dcc0}
    .rg-hero p{max-width:56ch;font-size:clamp(16px,1.5vw,19px);line-height:1.65;color:rgba(255,255,255,.88)}
    .rg-stats{display:flex;flex-wrap:wrap;margin-top:34px;border-top:1px solid rgba(255,255,255,.22);padding-top:20px;gap:0}
    .rg-stat{padding:0 30px 0 0;margin-right:30px;border-right:1px solid rgba(255,255,255,.22)}
    .rg-stat:last-child{border:0;margin:0}
    .rg-stat b{display:block;font-family:ui-serif,Georgia,serif;font-weight:500;font-size:clamp(24px,2.6vw,34px);line-height:1.1}
    .rg-stat span{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.7)}
    .rg-cue{position:absolute;right:28px;bottom:54px;z-index:2;display:flex;flex-direction:column;align-items:center;gap:10px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.8);writing-mode:vertical-rl}
    .rg-cue::after{content:"";width:1px;height:56px;background:linear-gradient(rgba(255,255,255,.8),transparent);animation:rgCue 2.2s ease-in-out infinite}
    @keyframes rgCue{0%{transform:scaleY(0);transform-origin:top}50%{transform:scaleY(1);transform-origin:top}51%{transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}
    .rg-cap{position:absolute;left:24px;bottom:14px;z-index:2;font-size:11px;color:rgba(255,255,255,.6)}
    .rg-cap a,.rg-sc-cr a,.rg-ph-cr a,.rg-foot a{color:inherit}
    /* SUBNAV */
    .rg-nav{position:sticky;top:74px;z-index:20;background:rgba(244,241,234,.86);backdrop-filter:saturate(160%) blur(14px);border-bottom:1px solid var(--rg-line)}
    .rg-nav .container{display:flex;gap:30px;overflow-x:auto;scrollbar-width:none}
    .rg-nav .container::-webkit-scrollbar{display:none}
    .rg-nav a{flex:0 0 auto;padding:17px 0 15px;font-size:14px;font-weight:600;color:var(--rg-muted);border-bottom:2px solid transparent;transition:color .2s,border-color .2s}
    .rg-nav a:hover{color:var(--rg-ink)}
    .rg-nav a.on{color:var(--rg-ink);border-color:var(--rg-gold)}
    .rg-num{font-family:ui-serif,Georgia,serif;color:var(--rg-gold);margin-right:8px;font-weight:500}
    /* SECTIONS */
    .rg-sec{padding:110px 0;scroll-margin-top:130px}
    .rg-head{display:grid;grid-template-columns:1.1fr .9fr;gap:48px;align-items:end;margin-bottom:54px}
    .rg-head h2{font-size:clamp(36px,4.6vw,62px);line-height:1;letter-spacing:-.02em;margin-top:16px}
    .rg-head p{color:var(--rg-muted);font-size:17px;line-height:1.7;max-width:52ch}
    /* ORTE / HÖHENPROFIL */
    .rg-profile{position:relative;height:210px;margin:0 0 30px}
    .rg-profile svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
    .rg-profile .rg-area{fill:url(#rgGrad)}
    .rg-profile .rg-path{fill:none;stroke:var(--rg-acc);stroke-width:2.2;vector-effect:non-scaling-stroke;stroke-dasharray:2000;stroke-dashoffset:2000;transition:stroke-dashoffset 2.2s cubic-bezier(.2,.7,.2,1)}
    .rg-profile.on .rg-path{stroke-dashoffset:0}
    .rg-pin{position:absolute;transform:translate(-50%,-50%);background:none;border:0;padding:0;cursor:pointer;font:inherit;color:var(--rg-ink)}
    .rg-pin i{display:block;width:18px;height:18px;margin:0 auto;border-radius:50%;background:var(--bg,#f4f1ea);border:2px solid var(--rg-acc);transition:transform .25s,background .25s,box-shadow .25s}
    .rg-pin:hover i,.rg-pin:focus-visible i{transform:scale(1.25)}
    .rg-pin[aria-selected="true"] i{background:var(--rg-acc);box-shadow:0 0 0 8px rgba(31,106,73,.14)}
    .rg-pin .rg-lbl{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);white-space:nowrap;text-align:center}
    .rg-pin .rg-lbl b{display:block;font-family:ui-serif,Georgia,serif;font-weight:600;font-size:18px}
    .rg-pin .rg-lbl small{font-size:12px;color:var(--rg-muted);letter-spacing:.04em}
    .rg-pin[aria-selected="true"] .rg-lbl b{color:var(--rg-acc)}
    .rg-place{display:grid;grid-template-columns:1.35fr 1fr;align-items:center}
    .js-rg .rg-place[hidden]{display:none}
    .rg-ph{position:relative;aspect-ratio:4/3;border-radius:6px;overflow:hidden;background:#dfe7e1;box-shadow:0 50px 90px -50px rgba(16,35,26,.6)}
    .rg-ph div{position:absolute;inset:0;background:center/cover no-repeat;transform:scale(1.04);transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}
    .rg-place.in .rg-ph div{transform:scale(1)}
    .rg-ph-cr{position:absolute;right:10px;bottom:8px;font-size:10.5px;color:rgba(255,255,255,.8);text-shadow:0 1px 4px rgba(0,0,0,.6)}
    .rg-card-txt{position:relative;margin-left:-70px;background:var(--surface,#fff);padding:46px 46px 44px;border-radius:6px;box-shadow:0 40px 80px -46px rgba(16,35,26,.45)}
    .rg-card-txt .rg-alt{font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--rg-gold)}
    .rg-card-txt h3{font-size:clamp(34px,3.6vw,48px);margin:10px 0 6px;letter-spacing:-.015em}
    .rg-card-txt .rg-church{display:flex;align-items:center;gap:8px;color:var(--rg-acc);font-weight:600;font-size:14px;margin-bottom:18px}
    .rg-card-txt p{color:#45524a;font-size:16.5px;line-height:1.75}
    .rg-place.in .rg-card-txt{animation:rgUp .6s cubic-bezier(.2,.7,.2,1)}
    @keyframes rgUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
    /* SKI */
    .rg-ski{position:relative;color:#fff;background:var(--rg-deep);overflow:hidden}
    .rg-ski-bg{position:absolute;inset:0;background:center/cover no-repeat;opacity:.9;transform:scale(1.05)}
    .rg-ski::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(100deg,rgba(10,22,16,.88) 0%,rgba(10,22,16,.55) 50%,rgba(10,22,16,.12) 100%)}
    .rg-ski .container{position:relative;z-index:2}
    .rg-ski h2{color:#fff;font-size:clamp(36px,4.6vw,62px);line-height:1;letter-spacing:-.02em;margin:16px 0 0;max-width:14ch}
    .rg-facts{display:grid;grid-template-columns:repeat(4,1fr);margin:56px 0 40px;border-top:1px solid rgba(255,255,255,.2)}
    .rg-fact{padding:26px 24px 0 0}
    .rg-fact+.rg-fact{padding-left:24px;border-left:1px solid rgba(255,255,255,.2)}
    .rg-fact b{display:block;white-space:nowrap;font-family:ui-serif,Georgia,serif;font-weight:400;font-size:clamp(36px,4.2vw,64px);line-height:1;font-variant-numeric:tabular-nums;color:#fff}
    .rg-fact span{display:block;margin-top:10px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#e9dcc0}
    .rg-ski p{max-width:66ch;color:rgba(255,255,255,.85);font-size:17px;line-height:1.75}
    .rg-ski .rg-cap{left:auto;right:24px}
    /* SAISON */
    .rg-seg{display:inline-flex;position:relative;background:var(--surface-2,#efeae0);border-radius:999px;padding:5px}
    .rg-seg button{position:relative;z-index:1;border:0;background:none;font:inherit;font-weight:600;font-size:15px;padding:12px 26px;border-radius:999px;cursor:pointer;color:var(--rg-muted);display:inline-flex;gap:9px;align-items:center;transition:color .25s}
    .rg-seg button[aria-pressed="true"]{color:#fff;background:var(--rg-ink)}
    .rg-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:34px 26px}
    .js-rg .rg-season[hidden]{display:none}
    .rg-sc-img{position:relative;aspect-ratio:4/3;border-radius:6px;overflow:hidden;background:#e3e9e5}
    .rg-sc-ph{position:absolute;inset:0;background:center/cover no-repeat;transition:transform .9s cubic-bezier(.2,.7,.2,1)}
    .rg-sc:hover .rg-sc-ph{transform:scale(1.06)}
    .rg-sc-none{display:flex;align-items:center;justify-content:center;color:var(--rg-acc);background:linear-gradient(140deg,#e7eee9,#d5e3da)}
    .rg-season.winter .rg-sc-none{color:#2f5f8a;background:linear-gradient(140deg,#e8eef6,#d3e0ee)}
    .rg-sc-cr{position:absolute;right:8px;bottom:6px;font-size:10px;color:rgba(255,255,255,.85);text-shadow:0 1px 4px rgba(0,0,0,.6)}
    .rg-sc-body{padding:20px 4px 0}
    .rg-sc-body h3{font-size:23px;margin-bottom:8px}
    .rg-sc-body p{color:#4b574f;font-size:15.5px;line-height:1.7}
    /* WISSEN */
    .rg-know{display:grid;grid-template-columns:.9fr 1.1fr;gap:64px}
    .rg-acc{border-top:1px solid var(--rg-line)}
    .rg-acc:last-child{border-bottom:1px solid var(--rg-line)}
    .rg-acc summary{cursor:pointer;list-style:none;padding:26px 0;font-family:ui-serif,Georgia,serif;font-weight:600;font-size:23px;display:flex;justify-content:space-between;align-items:center;gap:20px}
    .rg-acc summary::-webkit-details-marker{display:none}
    .rg-acc summary::after{content:"";flex:0 0 auto;width:34px;height:34px;border-radius:50%;border:1px solid var(--rg-line);background:linear-gradient(var(--rg-acc),var(--rg-acc)) center/12px 1.5px no-repeat,linear-gradient(var(--rg-acc),var(--rg-acc)) center/1.5px 12px no-repeat;transition:transform .3s}
    .rg-acc[open] summary::after{transform:rotate(45deg)}
    .rg-acc p{padding:0 50px 28px 0;color:#45524a;font-size:16.5px;line-height:1.75}
    /* CTA */
    .rg-cta{position:relative;margin-top:0;color:#fff;background:var(--rg-deep);overflow:hidden;text-align:center;padding:120px 0}
    .rg-cta-bg{position:absolute;inset:0;background:center/cover no-repeat;opacity:.5}
    .rg-cta::before{content:"";position:absolute;inset:0;z-index:1;background:radial-gradient(ellipse at center,rgba(10,22,16,.55),rgba(10,22,16,.88))}
    .rg-cta .container{position:relative;z-index:2}
    .rg-cta h2{color:#fff;font-size:clamp(36px,5vw,66px);letter-spacing:-.02em;margin:18px auto 34px;max-width:16ch}
    .rg-cta .rg-kick{justify-content:center}
    .rg-cta .rg-kick::after{content:"";width:34px;height:1px;background:currentColor}
    .rg-cta .hero-actions{justify-content:center}
    .rg-cta .btn-ghost{color:#fff;border-color:rgba(255,255,255,.45)}
    .rg-foot{padding:26px 0 40px;color:var(--rg-muted);font-size:12.5px;line-height:1.7}
    [data-rg-reveal]{opacity:0;transform:translateY(26px);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.7,.2,1)}
    [data-rg-reveal].vis{opacity:1;transform:none}
    .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
    @media(max-width:980px){.rg-head,.rg-know{grid-template-columns:1fr;gap:20px}.rg-grid{grid-template-columns:1fr 1fr}.rg-place{grid-template-columns:1fr}.rg-card-txt{margin:-60px 18px 0;padding:30px}.rg-facts{grid-template-columns:1fr 1fr}.rg-fact:nth-child(3){padding-left:0;border-left:0}.rg-fact{padding-bottom:26px}}
    @media(max-width:900px){.rg-nav{top:59px}.rg-hero{height:calc(100svh - 59px)}}
    @media(max-width:640px){.rg-stats{display:grid;grid-template-columns:1fr 1fr;row-gap:16px}.rg-stat{border:0;margin:0;padding:0}}
    @media(max-width:640px){.rg-sec{padding:76px 0}.rg-grid{grid-template-columns:1fr}.rg-stat{padding-right:18px;margin-right:18px}.rg-cue{display:none}.rg-profile{height:170px}.rg-pin .rg-lbl b{font-size:14px}.rg-pin .rg-lbl small{font-size:11px}.rg-acc summary{font-size:20px}.rg-acc p{padding-right:0}.rg-cta{padding:90px 0}}
    @media(prefers-reduced-motion:reduce){.rg-hero-img,.rg-cue::after{animation:none}[data-rg-reveal]{opacity:1;transform:none;transition:none}.rg-profile .rg-path{stroke-dashoffset:0;transition:none}}
    html:not(.js-rg) [data-rg-reveal]{opacity:1;transform:none}
  </style>
  <div class="rg">
  <section class="rg-hero">
    <div class="rg-hero-img" style="background-image:url('${esc(pimg(R.hero.photo))}')"></div>
    <div class="container">
      <div class="rg-kick">${esc(t(R.eyebrow))} · Montafon</div>
      <h1>${esc(t(R.title)).replace(/(Hochmontafon)$/, "<em>$1</em>")}</h1>
      <p>${esc(t(R.lead))}</p>
      <div class="rg-stats">${R.chips.map(([v, l]) => `<div class="rg-stat"><b>${esc(v)}</b><span>${esc(t(l))}</span></div>`).join("")}</div>
    </div>
    <a class="rg-cue" href="#orte">${esc(t(R.scroll))}</a>
    <span class="rg-cap">${esc(t(R.hero.caption))} · ${credit(R.hero.credit)}</span>
  </section>
  <nav class="rg-nav" aria-label="${esc(t(R.title))}"><div class="container">${R.nav
    .map(([id, l], i) => `<a href="#${id}" data-rg-nav="${id}"><span class="rg-num">0${i + 1}</span>${esc(t(l))}</a>`)
    .join("")}</div></nav>

  <section class="rg-sec" id="orte">
    <div class="container">
      <div class="rg-head" data-rg-reveal>
        <div><div class="rg-kick">01 · ${esc(t(R.placesTitle))}</div><h2>${esc(t(R.placesHead))}</h2></div>
        <p>${esc(t(R.placesSub))}</p>
      </div>
      <div class="rg-profile" id="rg-profile" role="tablist" aria-label="${esc(t(R.placesTitle))}">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="rgGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f6a49" stop-opacity=".18"/><stop offset="1" stop-color="#1f6a49" stop-opacity="0"/></linearGradient></defs>
          <path class="rg-area" d="${path} L100,100 L0,100 Z"/>
          <path class="rg-path" d="${path}"/>
        </svg>
        ${places
          .map(
            (p, i) => `<button class="rg-pin" role="tab" id="rg-tab-${i}" aria-controls="rg-place-${i}" aria-selected="${i === 0}" data-rg-place="${i}" style="left:${pts[i][0]}%;top:${pts[i][1]}%"><span class="rg-lbl"><b>${esc(p.name)}</b><small>${esc(p.alt)}</small></span><i></i></button>`
          )
          .join("")}
      </div>
      <p class="sr-only">${esc(t(R.valleyHint))}</p>
      ${places
        .map(
          (p, i) => `<article class="rg-place${i ? "" : " in"}" id="rg-place-${i}" role="tabpanel" aria-labelledby="rg-tab-${i}"${i ? " hidden" : ""}>
        <div class="rg-ph"><div style="background-image:url('${esc(pimg(p.photo))}')" role="img" aria-label="${esc(t(p.church))}, ${esc(p.name)}"></div><span class="rg-ph-cr">${credit(p.credit)}</span></div>
        <div class="rg-card-txt"><div class="rg-alt">${esc(p.alt)} · ${String(i + 1).padStart(2, "0")}/04</div><h3>${esc(p.name)}</h3><div class="rg-church">${icon("map-pin", { size: 16 })}${esc(t(p.church))}</div><p>${esc(t(p.text))}</p></div>
      </article>`
        )
        .join("")}
    </div>
  </section>

  <section class="rg-sec rg-ski" id="ski">
    ${R.skiPhoto ? `<div class="rg-ski-bg" style="background-image:url('${esc(pimg(R.skiPhoto.u))}')"></div>` : ""}
    <div class="container">
      <div class="rg-kick">02 · ${esc(t(R.nav[1][1]))}</div>
      <h2 data-rg-reveal>${esc(t(R.skiTitle))}</h2>
      <div class="rg-facts">${R.skiFacts.map(([l, v]) => `<div class="rg-fact" data-rg-reveal><b data-rg-count="${esc(v)}">${esc(v)}</b><span>${esc(t(l))}</span></div>`).join("")}</div>
      <p data-rg-reveal>${esc(t(R.skiText))}</p>
    </div>
    ${R.skiPhoto ? `<span class="rg-cap">${credit(R.skiPhoto.c)}</span>` : ""}
  </section>

  <section class="rg-sec" id="saison">
    <div class="container">
      <div class="rg-head" data-rg-reveal>
        <div><div class="rg-kick">03 · ${esc(t(R.nav[2][1]))}</div><h2>${esc(t(R.seasonHead))}</h2></div>
        <div><div class="rg-seg" role="group">
          <button type="button" data-rg-season="winter" aria-pressed="${winterNow}">${icon("snowflake", { size: 18 })}${esc(t(R.seasonWinter))}</button>
          <button type="button" data-rg-season="summer" aria-pressed="${!winterNow}">${icon("sun", { size: 18 })}${esc(t(R.seasonSummer))}</button>
        </div></div>
      </div>
      <div class="rg-season winter" data-season="winter"${winterNow ? "" : " hidden"}><h3 class="sr-only">${esc(t(R.winterTitle))}</h3><div class="rg-grid">${R.winter.map((w) => sCard(w, "snowflake")).join("")}</div></div>
      <div class="rg-season summer" data-season="summer"${winterNow ? " hidden" : ""}><h3 class="sr-only">${esc(t(R.summerTitle))}</h3><div class="rg-grid">${R.summer.map((w) => sCard(w, "sun")).join("")}</div></div>
    </div>
  </section>

  <section class="rg-sec" id="wissen" style="padding-top:20px">
    <div class="container rg-know">
      <div data-rg-reveal><div class="rg-kick">04 · ${esc(t(R.infoTitle))}</div><h2 style="font-size:clamp(34px,4vw,54px);margin-top:16px;letter-spacing:-.02em">${esc(t(R.infoTitle))}</h2><p style="color:var(--rg-muted);font-size:17px;line-height:1.7;margin-top:16px;max-width:40ch">${esc(t(R.infoSub))}</p></div>
      <div data-rg-reveal>${R.info.map(([h, p], i) => `<details class="rg-acc"${i === 0 ? " open" : ""}><summary>${esc(t(h))}</summary><p>${esc(t(p))}</p></details>`).join("")}</div>
    </div>
  </section>

  <section class="rg-cta">
    ${R.ctaPhoto ? `<div class="rg-cta-bg" style="background-image:url('${esc(pimg(R.ctaPhoto.u))}')"></div>` : ""}
    <div class="container" data-rg-reveal>
      <div class="rg-kick">VALUERO</div>
      <h2>${esc(t(R.ctaTitle))}</h2>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/unterkuenfte">${icon("bed-double")}${esc(t(R.ctaStays))}</a>
        <a class="btn btn-ghost" href="/gastronomie">${icon("utensils")}${esc(t(R.ctaFood))}</a>
        <a class="btn btn-ghost" href="/veranstaltungen">${icon("calendar-days")}${esc(t(R.ctaEvents))}</a>
      </div>
    </div>
  </section>
  <div class="container rg-foot">${esc(t(R.updated))}<br>${esc(t(R.creditsTitle))} (Wikimedia Commons): ${allCredits.map((x) => credit(x.credit || x.c)).join(" · ")}</div>
  </div>
  <script>
  (function(){
    document.documentElement.classList.add("js-rg");
    var pins=[].slice.call(document.querySelectorAll("[data-rg-place]"));
    function show(i,focus){pins.forEach(function(b,j){var on=j===i;b.setAttribute("aria-selected",on);b.tabIndex=on?0:-1;var p=document.getElementById("rg-place-"+j);if(on){p.hidden=false;p.classList.remove("in");void p.offsetWidth;p.classList.add("in")}else{p.hidden=true;p.classList.remove("in")}});if(focus)pins[i].focus()}
    pins.forEach(function(b,i){b.tabIndex=i?-1:0;b.addEventListener("click",function(){show(i)});b.addEventListener("keydown",function(e){if(e.key==="ArrowRight")show((i+1)%pins.length,true);if(e.key==="ArrowLeft")show((i+pins.length-1)%pins.length,true)})});
    var sb=[].slice.call(document.querySelectorAll("[data-rg-season]"));
    sb.forEach(function(b){b.addEventListener("click",function(){var s=b.getAttribute("data-rg-season");sb.forEach(function(x){x.setAttribute("aria-pressed",x===b)});[].forEach.call(document.querySelectorAll("[data-season]"),function(g){g.hidden=g.getAttribute("data-season")!==s;if(!g.hidden)[].forEach.call(g.querySelectorAll("[data-rg-reveal]"),function(el){el.classList.add("vis")})})})});
    var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(!("IntersectionObserver" in window)||reduce){[].forEach.call(document.querySelectorAll("[data-rg-reveal]"),function(el){el.classList.add("vis")});var pr=document.getElementById("rg-profile");if(pr)pr.classList.add("on");return}
    var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vis");ro.unobserve(e.target)}})},{threshold:.12});
    [].forEach.call(document.querySelectorAll("[data-rg-reveal]"),function(el){ro.observe(el)});
    var po=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("on");po.unobserve(e.target)}})},{threshold:.3});
    var pr=document.getElementById("rg-profile");if(pr)po.observe(pr);
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var raw=e.target.getAttribute("data-rg-count"),m=raw.match(/^([\d.]+)(.*)$/);if(!m)return;var end=parseFloat(m[1].replace(/\./g,"")),suf=m[2],t0=null;function f(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/1400),v=Math.round(end*(1-Math.pow(1-k,3)));e.target.textContent=(end>=1000?v.toLocaleString("de-AT"):v)+suf;if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)})},{threshold:.5});
    [].forEach.call(document.querySelectorAll("[data-rg-count]"),function(n){io.observe(n)});
    var links=[].slice.call(document.querySelectorAll("[data-rg-nav]"));
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle("on",a.getAttribute("data-rg-nav")===e.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});
    ["orte","ski","saison","wissen"].forEach(function(id){var el=document.getElementById(id);if(el)so.observe(el)});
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
