// Verwaltungs-Schnittstelle für admin.valuero.at (Server-zu-Server, Kopfzeile x-sync-token = VALUERO_SYNC_TOKEN).
// Lokale, Termine, Unterkünfte, Vereins-Quellen, Texte & Bilder und Übersetzungen werden dort bearbeitet;
// die frühere eigene Verwaltung unter /admin leitet nur noch dorthin weiter.
//
// Hochgeladene Bilder liegen als Data-URL in der Datenbank. Damit sie nicht bei jedem Öffnen hin- und hergeschickt werden,
// steht in den Antworten statt des Inhalts ein Merker „behalten:<Prüfsumme>“ – beim Speichern wird er wieder eingesetzt.
const crypto = require("crypto");
const express = require("express");

const KEEP = "behalten:";
const sha = (s) => crypto.createHash("sha1").update(s).digest("hex").slice(0, 24);
const sameToken = (a, b) => {
  const h = (x) => crypto.createHash("sha256").update(String(x)).digest();
  return !!a && !!b && crypto.timingSafeEqual(h(a), h(b));
};

// Texte & Bilder der Seiten (nur diese Schlüssel sind änderbar)
const TEXTE = [
  { titel: "Allgemein", felder: [["site_tagline", "Slogan (Untertitel)"], ["contact_email", "Kontakt-E-Mail"], ["logo_image", "Logo (Kopfzeile, Fußzeile & groß auf der Startseite)", "bild", "Am besten ein transparentes PNG in Weiß oder Hell. Leer = Schriftzug „VALUERO“."]] },
  { titel: "Startseite", felder: [["home_hero_title", "Titel"], ["home_hero_sub", "Untertitel", "lang"], ["home_intro", "Einleitung", "lang"], ["home_card_unterkuenfte", "Kachel: Unterkünfte", "lang"], ["home_card_gastronomie", "Kachel: Gastronomie", "lang"], ["home_card_veranstaltungen", "Kachel: Veranstaltungen", "lang"], ["home_hero_image", "Hintergrundbild (optional)", "bild"]] },
  { titel: "Seite Unterkünfte", felder: [["unterkuenfte_title", "Titel"], ["unterkuenfte_sub", "Untertitel"], ["unterkuenfte_intro", "Einleitung", "lang"], ["unterkuenfte_hero_image", "Bild der Kachel auf der Startseite", "bild"]] },
  { titel: "Seite Gastronomie", felder: [["gastronomie_title", "Titel"], ["gastronomie_sub", "Untertitel"], ["gastronomie_intro", "Einleitung", "lang"], ["gastronomie_hero_image", "Bild der Kachel auf der Startseite", "bild"]] },
  { titel: "Seite Veranstaltungen", felder: [["veranstaltungen_title", "Titel"], ["veranstaltungen_sub", "Untertitel"], ["veranstaltungen_intro", "Einleitung", "lang"], ["veranstaltungen_hero_image", "Bild der Kachel auf der Startseite", "bild"]] },
  { titel: "Über VALUERO", felder: [["about_title", "Titel"], ["about_meaning", "Bedeutung (Valu / ero)", "lang"], ["about_lead", "Leitsatz", "lang"], ["about_block1_title", "Block 1 – Titel"], ["about_block1_text", "Block 1 – Text", "lang"], ["about_block2_title", "Block 2 – Titel"], ["about_block2_text", "Block 2 – Text", "lang"], ["about_hero_image", "Bild zu Block 1 (optional)", "bild"]] },
  { titel: "Rechtstexte", hinweis: "HTML ist erlaubt.", felder: [["impressum_html", "Impressum", "lang"], ["datenschutz_html", "Datenschutz", "lang"], ["agb_html", "AGB", "lang"]] },
].map((g) => ({ ...g, felder: g.felder.map(([key, label, art = "kurz", hinweis = ""]) => ({ key, label, art, hinweis })) }));
const TEXT_FELD = new Map(TEXTE.flatMap((g) => g.felder.map((f) => [f.key, f])));

// Adresse in der Schnittstelle → Tabelle/Spalten (KIND in server.js)
const BEREICH = { lokale: "gastronomie", termine: "veranstaltungen", unterkuenfte: "unterkuenfte" };
const GEHEIM = ["api_key", "beds24_token"]; // nie ausgeben, nur „hinterlegt ja/nein“
const STATUS = ["approved", "pending", "rejected"];

module.exports = function setupAdminApi({ app, db, KIND, valuesFor, pimg, parseGallery, dateISO, FEATURE_CATEGORIES, platform, i18n, vereine, zeiten, canTranslate }) {
  const r = express.Router();
  const fail = (status, message) => Object.assign(new Error(message), { status });
  const nr = (v) => {
    const n = Number(v);
    if (!Number.isInteger(n) || n < 1) throw fail(404, "Eintrag nicht gefunden.");
    return n;
  };
  const h = (fn) => async (req, res) => {
    try {
      const out = await fn(req);
      res.set("Cache-Control", "no-store").json({ ok: true, ...out });
    } catch (e) {
      if (!e.status) console.error("Verwaltung:", req.method, req.path, e);
      res.status(e.status || 500).json({ error: e.status ? e.message : "Auf valuero.at ist etwas schiefgelaufen. Bitte erneut versuchen." });
    }
  };

  r.use((req, res, next) => {
    if (sameToken(req.get("x-sync-token"), process.env.VALUERO_SYNC_TOKEN)) return next();
    res.status(401).json({ error: "Ungültiges Token." });
  });

  // ---------- Bilder ----------
  const bild = (v) => ({ wert: String(v).startsWith("data:") ? KEEP + sha(v) : v, url: pimg(v) });
  // Merker auflösen (nur Bilder, die der Eintrag schon hatte); neue Bilder: Data-URL, https-Adresse oder eigene Datei (/…)
  const bildWert = (v, known) => {
    const s = String(v || "").trim();
    if (!s) return "";
    if (s.startsWith(KEEP)) return known.get(s) || "";
    if (/^data:image\/(png|jpe?g|webp|gif|avif);base64,[A-Za-z0-9+/=]+$/i.test(s)) return s;
    if (/^https?:\/\/[^\s"'<>|]+$/i.test(s) || /^\/[\w\-./]+$/.test(s)) return s;
    throw fail(400, "Bitte ein JPG-, PNG- oder WebP-Bild oder eine Adresse mit https:// verwenden.");
  };
  const merker = (values) => new Map(values.filter((v) => String(v || "").startsWith("data:")).map((v) => [KEEP + sha(v), v]));
  const bilderVon = (row) => [row.image, ...(row.gallery === undefined ? [] : parseGallery(row.gallery))].filter((u, i, a) => u && a.indexOf(u) === i);

  // ---------- Einträge ----------
  const cfgOf = (req) => {
    const kind = Object.prototype.hasOwnProperty.call(BEREICH, req.params.bereich) ? BEREICH[req.params.bereich] : null;
    if (!kind) throw fail(404, "Unbekannter Bereich.");
    return { kind, ...KIND[kind] };
  };
  const cut = (s, n) => {
    const t = String(s || "").replace(/\s+/g, " ").trim();
    return t.length > n ? t.slice(0, n - 1).trimEnd() + "…" : t;
  };
  function listRow(kind, row) {
    const out = { id: row.id, name: row.name, location: row.location || "", type: row.type || "", bild: pimg(row.image || "") || "", text: cut(row.description, 160) };
    if (kind === "veranstaltungen")
      Object.assign(out, { von: dateISO(row.event_date), bis: dateISO(row.event_end_date), zusatz: row.date_text || "", status: row.status || "pending", einreicher: row.submitter || "", veranstalter: row.organizer || "", logo: pimg(row.logo || "") || "", automatisch: !!row.source_key });
    if (kind === "gastronomie") Object.assign(out, { fehlt: [["street", "Adresse"], ["phone", "Telefon"], ["opening_hours", "Öffnungszeiten"]].filter(([k]) => !String(row[k] || "").trim()).map((x) => x[1]) });
    if (kind === "unterkuenfte") Object.assign(out, { haus: row.partner_slug || "", buchbar: !!(String(row.api_url || "").trim() || String(row.beds24_property_id || "").trim()) });
    return out;
  }
  async function fullRow(kind, cfg, row) {
    const e = { id: row.id };
    for (const c of cfg.cols) {
      if (c === "image" || c === "gallery") continue;
      if (GEHEIM.includes(c)) e["hat_" + c] = !!String(row[c] || "").trim();
      else e[c] = c === "event_date" || c === "event_end_date" ? dateISO(row[c]) : row[c] == null ? "" : row[c];
    }
    e.bilder = bilderVon(row).map(bild);
    if (kind === "veranstaltungen") Object.assign(e, { einreicher: row.submitter || "", veranstalter: row.organizer || "", automatisch: !!row.source_key });
    if (kind === "unterkuenfte") {
      const plat = platform.of(row);
      e.haus = plat ? { slug: plat.slug, url: plat.base + "/b/" + plat.slug } : null;
      e.zimmer = (await db.query("SELECT id, name, beds24_room_id, max_guests FROM rooms WHERE accommodation_id=$1 ORDER BY sort, id", [row.id])).rows;
    }
    return e;
  }
  const load = async (cfg, id) => {
    const row = (await db.query(`SELECT * FROM ${cfg.table} WHERE id=$1`, [nr(id)])).rows[0];
    if (!row) throw fail(404, "Eintrag nicht gefunden.");
    return row;
  };
  // Eingaben → Spaltenwerte. Nicht mitgeschickte Felder behalten ihren Wert.
  function werte(kind, cfg, body, row) {
    const b = body || {};
    const merged = {};
    for (const c of cfg.cols) {
      if (GEHEIM.includes(c)) merged[c] = String(b[c] || "").trim() || (b["loesche_" + c] ? "" : (row && row[c]) || "");
      else if (b[c] !== undefined) merged[c] = typeof b[c] === "string" ? b[c].trim() : b[c];
      else merged[c] = row ? (c === "event_date" || c === "event_end_date" ? dateISO(row[c]) : row[c]) : "";
    }
    if (Array.isArray(b.bilder)) {
      const known = merker(row ? bilderVon(row) : []);
      const pics = b.bilder.slice(0, 40).map((x) => bildWert(x, known)).filter((u, i, a) => u && a.indexOf(u) === i);
      merged.image = pics[0] || "";
      if (cfg.cols.includes("gallery")) merged.gallery = pics.slice(1).join("\n");
    }
    merged.name = String(merged.name || "").trim().slice(0, 200);
    if (!merged.name) throw fail(400, "Bitte einen Namen angeben.");
    for (const c of ["link", "website", "order_link", "menu_link", "api_url"]) {
      if (merged[c] === undefined || !merged[c]) continue;
      let u = String(merged[c]).trim();
      if (b[c] !== undefined && !/^[a-z][a-z0-9+.-]*:/i.test(u) && /^[^\s/]+\.[a-z]{2,}/i.test(u)) u = "https://" + u;
      if (b[c] !== undefined && !/^(https?:\/\/|mailto:|tel:)\S+$/i.test(u)) throw fail(400, `Bitte die Adresse „${cut(u, 60)}“ prüfen – sie muss mit https:// beginnen.`);
      merged[c] = u;
    }
    if (kind === "veranstaltungen") {
      if (!STATUS.includes(merged.status)) merged.status = row ? row.status : "approved";
      if (merged.event_end_date && !merged.event_date) throw fail(400, "Bitte auch den ersten Tag angeben.");
      if (merged.event_end_date && merged.event_end_date < merged.event_date) throw fail(400, "Das Ende liegt vor dem Beginn.");
      if (merged.event_end_date === merged.event_date) merged.event_end_date = "";
    }
    return valuesFor(cfg.cols, merged);
  }
  // Zimmer einer Unterkunft (je Zimmer eine Beds24-Zimmer-ID); weggelassene Zimmer werden entfernt
  async function saveRooms(accId, list) {
    if (!Array.isArray(list)) return;
    const keep = [];
    let i = 0;
    for (const z of list.slice(0, 60)) {
      const name = String((z && z.name) || "").trim().slice(0, 120);
      const rid = String((z && z.beds24_room_id) || "").trim().slice(0, 40);
      if (!name && !rid) continue;
      const vals = [name || "Zimmer", rid, parseInt(z.max_guests, 10) || 0, i++, accId];
      const upd = Number.isInteger(Number(z.id)) && Number(z.id) > 0 ? await db.query("UPDATE rooms SET name=$1, beds24_room_id=$2, max_guests=$3, sort=$4 WHERE accommodation_id=$5 AND id=$6 RETURNING id", [...vals, Number(z.id)]) : { rows: [] };
      keep.push(upd.rows[0] ? upd.rows[0].id : (await db.query("INSERT INTO rooms (name, beds24_room_id, max_guests, sort, accommodation_id) VALUES ($1,$2,$3,$4,$5) RETURNING id", vals)).rows[0].id);
    }
    for (const x of (await db.query("SELECT id FROM rooms WHERE accommodation_id=$1", [accId])).rows) if (!keep.includes(x.id)) await db.query("DELETE FROM rooms WHERE id=$1", [x.id]);
  }

  // ---------- Übersicht ----------
  const count = async (sql) => (await db.query(sql)).rows[0].c;
  r.get("/uebersicht", h(async () => ({
    lokale: await count("SELECT COUNT(*)::int AS c FROM gastro"),
    termine: await count("SELECT COUNT(*)::int AS c FROM events"),
    unterkuenfte: await count("SELECT COUNT(*)::int AS c FROM accommodations"),
    offen: await count("SELECT COUNT(*)::int AS c FROM events WHERE status='pending'"),
  })));

  // ---------- Vereine (Quellen der automatischen Termine) ----------
  const quelle = (s) => ({ id: s.id, name: s.name, url: String(s.url || "").split(/\s+/).filter(Boolean).join("\n"), location: s.location || "", logo: s.logo || "", logoUrl: pimg(s.logo || "") || "", active: s.active !== false, letzterAbruf: s.last_run || null, fehler: String(s.last_status || "").startsWith("Fehler") ? s.last_status : "", gefunden: s.last_found || 0, neu: s.last_added || 0 });
  const quelleIn = (b) => {
    const name = String((b && b.name) || "").trim().slice(0, 120);
    const url = String((b && b.url) || "").split(/\s+/).filter((s) => /^https?:\/\/\S+$/i.test(s)).slice(0, 5).join("\n");
    if (!name) throw fail(400, "Bitte den Namen des Vereins angeben.");
    if (!url) throw fail(400, "Bitte die Adresse der Termin-Seite mit https:// angeben.");
    const logo = String((b && b.logo) || "").trim();
    if (logo && !/^(https?:\/\/\S+|\/[\w\-./]+)$/i.test(logo)) throw fail(400, "Bitte die Bild-Adresse des Logos mit https:// angeben.");
    return [name, url, String((b && b.location) || "").trim().slice(0, 80), !(b && b.active === false), logo.slice(0, 500)];
  };
  r.get("/vereine", h(async () => ({
    quellen: (await db.query("SELECT * FROM event_sources ORDER BY active DESC, name")).rows.map(quelle),
    sofort: (await vereine.getSetting("vereinstermine_auto", "1")) === "1",
    letzterLauf: await vereine.getSetting("vereinstermine_last_run", ""),
    laeuft: vereine.isRunning(),
    bereit: !!canTranslate(),
  })));
  r.post("/vereine", h(async (req) => {
    const [name, url, location, active, logo] = quelleIn(req.body);
    const x = (await db.query("INSERT INTO event_sources (name, url, location, active, logo) VALUES ($1,$2,$3,$4,$5) RETURNING id", [name, url, location, active, logo])).rows[0];
    return { id: x.id };
  }));
  r.put("/vereine/einstellungen", h(async (req) => {
    await vereine.setSetting("vereinstermine_auto", req.body && req.body.sofort ? "1" : "0");
    return {};
  }));
  r.post("/vereine/abrufen", h(async () => {
    if (!canTranslate()) throw fail(400, "Der automatische Abruf ist auf valuero.at gerade nicht eingerichtet.");
    vereine.runAll("von Hand").catch((e) => console.error("Vereins-Termine:", e.message));
    return { laeuft: true };
  }));
  r.put("/vereine/:id", h(async (req) => {
    const id = nr(req.params.id);
    const u = await db.query("UPDATE event_sources SET name=$2, url=$3, location=$4, active=$5, logo=$6 WHERE id=$1 RETURNING id", [id, ...quelleIn(req.body)]);
    if (!u.rows.length) throw fail(404, "Verein nicht gefunden.");
    await vereine.syncEventOrg();
    return { id };
  }));
  r.delete("/vereine/:id", h(async (req) => {
    await db.query("DELETE FROM event_sources WHERE id=$1", [nr(req.params.id)]);
    return {};
  }));

  // ---------- Öffnungszeiten der Lokale (wöchentliche Suche) ----------
  r.get("/oeffnungszeiten", h(async () => ({
    eintraege: await zeiten.stand(),
    auto: (await vereine.getSetting("oeffnungszeiten_auto", "0")) === "1",
    letzterLauf: await vereine.getSetting("oeffnungszeiten_last_run", ""),
    laeuft: zeiten.isRunning(),
    bereit: !!canTranslate(),
  })));
  r.put("/oeffnungszeiten/einstellungen", h(async (req) => {
    await vereine.setSetting("oeffnungszeiten_auto", req.body && req.body.auto ? "1" : "0");
    return {};
  }));
  r.post("/oeffnungszeiten/abrufen", h(async () => {
    if (!canTranslate()) throw fail(400, "Die automatische Suche ist auf valuero.at gerade nicht eingerichtet.");
    zeiten.runAll("von Hand").catch((e) => console.error("Öffnungszeiten:", e.message));
    return { laeuft: true };
  }));
  r.post("/oeffnungszeiten/:id/:was(uebernehmen|verwerfen)", h(async (req) => {
    if (!(await zeiten[req.params.was](nr(req.params.id), String((req.body && req.body.vorschlag) || "")))) throw fail(409, "Dieser Vorschlag ist nicht mehr aktuell. Bitte die Seite neu laden.");
    return {};
  }));

  // ---------- Texte & Bilder ----------
  r.get("/texte", h(async () => {
    const c = await db.getAllContent();
    return { gruppen: TEXTE.map((g) => ({ ...g, felder: g.felder.map((f) => (f.art === "bild" ? { ...f, bild: c[f.key] ? bild(c[f.key]) : null } : { ...f, wert: c[f.key] || "" })) })) };
  }));
  r.put("/texte", h(async (req) => {
    const t = (req.body && req.body.texte) || {};
    const c = await db.getAllContent();
    const todo = [];
    for (const [k, v] of Object.entries(t)) {
      const f = TEXT_FELD.get(k);
      if (!f) throw fail(400, "Unbekanntes Textfeld.");
      todo.push([k, f.art === "bild" ? bildWert(v, merker([c[k]])) : String(v == null ? "" : v).slice(0, 200000)]);
    }
    for (const [k, v] of todo) await db.setContent(k, v);
    return { gespeichert: todo.length };
  }));

  // ---------- Übersetzungen ----------
  r.get("/uebersetzungen", h(async (req) => {
    const q = String(req.query.q || "").trim().slice(0, 100);
    const like = "%" + q.replace(/[\\%_]/g, "\\$&") + "%";
    const sql = "SELECT hash, lang, src, text, manual FROM auto_translations";
    const rows = q ? (await db.query(sql + " WHERE src ILIKE $1 OR text ILIKE $1 ORDER BY created_at DESC LIMIT 300", [like])).rows : (await db.query(sql + " ORDER BY created_at DESC LIMIT 300")).rows;
    return { eintraege: rows };
  }));
  r.put("/uebersetzungen/:lang/:hash", h(async (req) => {
    const text = String((req.body && req.body.text) || "").trim().slice(0, 8000);
    if (!text) throw fail(400, "Bitte einen Text eingeben.");
    const x = (await db.query("UPDATE auto_translations SET text=$3, manual=TRUE WHERE lang=$1 AND hash=$2 RETURNING src, lang, text", [req.params.lang, req.params.hash, text])).rows[0];
    if (!x) throw fail(404, "Übersetzung nicht gefunden.");
    i18n.dyn.set(x.src, x.lang, x.text);
    return {};
  }));

  // ---------- Lokale / Termine / Unterkünfte ----------
  r.get("/:bereich", h(async (req) => {
    const { kind, table } = cfgOf(req);
    const rows = (await db.query(`SELECT * FROM ${table} ORDER BY ${kind === "veranstaltungen" ? "event_date, id" : "sort, id"}`)).rows;
    return { eintraege: rows.map((x) => listRow(kind, x)), ...(kind === "unterkuenfte" ? { merkmale: FEATURE_CATEGORIES } : {}) };
  }));
  r.post("/:bereich", h(async (req) => {
    const cfg = cfgOf(req);
    const vals = werte(cfg.kind, cfg, req.body, null);
    const x = (await db.query(`INSERT INTO ${cfg.table} (${cfg.cols.join(",")}) VALUES (${cfg.cols.map((_, i) => "$" + (i + 1)).join(",")}) RETURNING id`, vals)).rows[0];
    if (cfg.kind === "unterkuenfte") await saveRooms(x.id, req.body.zimmer);
    return { id: x.id };
  }));
  r.get("/:bereich/:id", h(async (req) => {
    const cfg = cfgOf(req);
    return { eintrag: await fullRow(cfg.kind, cfg, await load(cfg, req.params.id)) };
  }));
  r.put("/:bereich/:id", h(async (req) => {
    const cfg = cfgOf(req);
    const row = await load(cfg, req.params.id);
    const vals = werte(cfg.kind, cfg, req.body, row);
    await db.query(`UPDATE ${cfg.table} SET ${cfg.cols.map((c, i) => `${c}=$${i + 1}`).join(",")} WHERE id=$${vals.length + 1}`, [...vals, row.id]);
    if (cfg.kind === "unterkuenfte") await saveRooms(row.id, req.body.zimmer);
    return { id: row.id };
  }));
  r.post("/termine/:id/status", h(async (req) => {
    const status = String((req.body && req.body.status) || "");
    if (!STATUS.includes(status)) throw fail(400, "Unbekannter Status.");
    const u = await db.query("UPDATE events SET status=$2 WHERE id=$1 RETURNING id", [nr(req.params.id), status]);
    if (!u.rows.length) throw fail(404, "Termin nicht gefunden.");
    return {};
  }));
  r.delete("/:bereich/:id", h(async (req) => {
    const cfg = cfgOf(req);
    const row = await load(cfg, req.params.id);
    // Termine von Vereinsseiten nur ausblenden – ganz gelöscht würde sie der nächste Montags-Abruf wieder anlegen
    if (row.source_key) {
      await db.query("UPDATE events SET status='rejected' WHERE id=$1", [row.id]);
      return { ausgeblendet: true };
    }
    await db.query(`DELETE FROM ${cfg.table} WHERE id=$1`, [row.id]);
    return { geloescht: true };
  }));
  r.use((_req, res) => res.status(404).json({ error: "Unbekannter Endpunkt." }));

  app.use("/api/verwaltung", r);
};

// Frühere Verwaltung unter /admin → passende Stelle in admin.valuero.at
const ZIEL = { gastronomie: "lokale", veranstaltungen: "termine", unterkuenfte: "unterkuenfte", vereinstermine: "vereine", webdesign: "texte", uebersetzungen: "uebersetzungen" };
module.exports.redirectOldAdmin = (req, res, next) => {
  if (process.env.ALTE_VERWALTUNG === "1") return next(); // Notausgang, falls admin.valuero.at einmal nicht erreichbar ist
  const m = /^\/([a-z]+)(?:\/(\d+))?/.exec(req.path) || [];
  const b = Object.prototype.hasOwnProperty.call(ZIEL, m[1] || "") ? ZIEL[m[1]] : "";
  const base = (process.env.ADMIN_URL || "https://admin.valuero.at").replace(/\/+$/, "");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.redirect(302, base + "/admin/valuero" + (b ? `?bereich=${b}${m[2] ? "&id=" + m[2] : ""}` : ""));
};
