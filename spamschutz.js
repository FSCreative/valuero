// Schutz der öffentlichen Formulare vor Bots – ohne fremde Dienste (kein Captcha, keine Cookies):
// 1. signierter Zeitstempel im Formular (nicht älter als 1 Tag, nicht schneller als 3 Sekunden, nur einmal verwendbar)
// 2. unsichtbares Köderfeld, das nur Bots ausfüllen
// 3. zweiter Schlüssel, den erst der Browser per Skript setzt (einfache Scanner führen kein JavaScript aus)
// 4. Obergrenze pro Besucher und insgesamt
// 5. Plausibilität der Angaben (richtiger Name, Datum ab heute, echte E-Mail, kein Programmcode)
const crypto = require("crypto");

const SECRET = crypto.createHash("sha256").update("formularschutz|" + (process.env.VALUERO_SYNC_TOKEN || crypto.randomBytes(32).toString("hex"))).digest();
const MIN_MS = 3000;
const MAX_MS = 24 * 3600e3;
const NEU_LADEN = "Bitte lade die Seite neu und sende das Formular noch einmal ab.";
const ZU_VIELE = "Zu viele Versuche – bitte probiere es in einer Stunde noch einmal.";

const sign = (s) => crypto.createHmac("sha256", SECRET).update(s).digest("hex").slice(0, 32);
const token = (now = Date.now()) => {
  const s = now.toString(36) + "." + crypto.randomBytes(6).toString("hex");
  return s + "." + sign(s);
};
const spiegel = (t) => String(t).split("").reverse().join("");

// Versteckte Felder fürs Formular; das Skript setzt den zweiten Schlüssel erst, wenn jemand das Formular benutzt
const felder = () =>
  `<input type="hidden" name="fs_t" value="${token()}"><input type="hidden" name="fs_k" value="">` +
  `<div aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden"><input type="text" name="fs_firma" tabindex="-1" autocomplete="off"></div>`;

// ---------- Obergrenzen ----------
const zaehler = new Map(); // Schlüssel → { n, bis }
function zuOft(key, max, ms, now = Date.now()) {
  if (zaehler.size > 20000) for (const [k, v] of zaehler) if (v.bis < now) zaehler.delete(k);
  if (zaehler.size > 20000) zaehler.clear();
  const z = zaehler.get(key);
  if (!z || z.bis < now) {
    zaehler.set(key, { n: 1, bis: now + ms });
    return false;
  }
  return ++z.n > max;
}
// Letzter X-Forwarded-For-Eintrag = vom eigenen Proxy gesetzt (nicht fälschbar), hinter Cloudflare aber von vielen geteilt.
// Deshalb zwei Grenzen: eng je Besucher (cf-connecting-ip), großzügig je Verbindung.
function zuVieleAnfragen(req, name, max) {
  const letzte = String(req.headers["x-forwarded-for"] || (req.socket && req.socket.remoteAddress) || "").split(",").pop().trim();
  const besucher = String(req.headers["cf-connecting-ip"] || letzte).slice(0, 64);
  const a = zuOft(`${name}|b|${besucher}`, max, 3600e3);
  const b = zuOft(`${name}|v|${letzte}`, max * 5, 3600e3);
  return a || b;
}

// ---------- Formular geprüft? ----------
const benutzt = new Map(); // verwendete Zeitstempel → gültig bis
function pruefeFormular(body, now = Date.now()) {
  const b = body || {};
  const t = typeof b.fs_t === "string" ? b.fs_t : "";
  const m = /^([a-z0-9]{6,12})\.([a-f0-9]{12})\.([a-f0-9]{32})$/.exec(t);
  if (!m || !crypto.timingSafeEqual(Buffer.from(sign(m[1] + "." + m[2])), Buffer.from(m[3]))) return NEU_LADEN;
  if (b.fs_firma !== "" || b.fs_k !== spiegel(t)) return NEU_LADEN;
  const alter = now - parseInt(m[1], 36);
  if (alter > MAX_MS || alter < MIN_MS || benutzt.has(t)) return NEU_LADEN;
  return "";
}
function verbraucht(body, now = Date.now()) {
  for (const [k, bis] of benutzt) if (bis < now) benutzt.delete(k);
  benutzt.set(body.fs_t, now + MAX_MS);
}

// ---------- Angaben einer Veranstaltung ----------
const CODE =
  /<\/?[a-z!?%]|javascript:|\$\{|\{\{|\.\.[/\\]|\/etc\/passwd|\bunion\s+(all\s+)?select\b|\b(sleep|benchmark|pg_sleep|extractvalue|updatexml)\s*\(|\bwaitfor\s+delay\b|['"]\s*(or|and)\s+['"(]*\w+['")]*\s*=|\bxp_cmdshell\b|\0/i;
const buchstaben = (s) => (String(s).match(/\p{L}/gu) || []).length;
const text = (v) => (typeof v === "string" ? v.trim() : "");
const ISO = /^\d{4}-\d{2}-\d{2}$/;
function pruefeVeranstaltung(b, heute) {
  for (const k of ["name", "description", "location", "type", "date_text", "website", "submitter", "event_date", "event_end_date"]) {
    if (b[k] !== undefined && typeof b[k] !== "string") return NEU_LADEN;
    if (CODE.test(b[k] || "")) return "Bitte nur normalen Text eingeben, ohne Sonderzeichen wie < oder {.";
  }
  if (buchstaben(text(b.name)) < 3) return "Bitte gib den vollständigen Namen der Veranstaltung an.";
  if (buchstaben(text(b.description)) < 10) return "Bitte beschreibe die Veranstaltung in ein, zwei Sätzen.";
  if (buchstaben(text(b.location)) < 3) return "Bitte gib den Veranstaltungsort an.";
  if (buchstaben(text(b.type)) < 3) return "Bitte gib die Art der Veranstaltung an.";
  const von = text(b.event_date);
  const bis = text(b.event_end_date);
  if (!ISO.test(von) || isNaN(Date.parse(von))) return "Bitte gib ein gültiges Datum an.";
  const ende = ISO.test(bis) && bis > von ? bis : von;
  if (ende < heute || von > String(Number(heute.slice(0, 4)) + 3) + heute.slice(4)) return "Bitte prüfe das Datum – die Veranstaltung muss in der Zukunft liegen.";
  const mail = text(b.submitter);
  if (mail && (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(mail) || /@(b|example|test)\.[a-z]+$/i.test(mail))) return "Bitte prüfe deine E-Mail-Adresse.";
  if ((String(b.description).match(/https?:\/\//gi) || []).length > 2) return "Bitte höchstens zwei Links in der Beschreibung verwenden.";
  return "";
}
// Nur im Browser verkleinerte Bilder annehmen (keine fremden Adressen, kein SVG)
const istBild = (s) => /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(String(s || ""));

module.exports = { felder, token, spiegel, pruefeFormular, verbraucht, pruefeVeranstaltung, zuVieleAnfragen, istBild, ZU_VIELE, NEU_LADEN };
