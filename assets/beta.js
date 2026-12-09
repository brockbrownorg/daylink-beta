// Beta page: the page carries only SHA-256 hashes of the
// tester codes, never the codes themselves. Pick a version,
// type the code, and the Download button starts the file.
const CODE_HASHES = [
  "fc26a87052c1a8fd6065459bfed895439c62159637c17bc9ea6ec6293913d647",
  "0b17adc3c579d233e588670a83940b653fdfcab7576ae3bd9fe7c28c7964d78a"
];
// Mac only codes open the Mac download only.
const MAC_ONLY_HASHES = [
  "6979ce2825cb3f440f987bbc487d62087c333abb99b56062c561ca557392d960"
];
const WIN_ONLY_HASHES = ["5ca253234b5830128cf0b7f9fba7760d1e176d8f731a2b705ad28e7a9e0efa58"];

// Page language strings: the beta page speaks the language of
// its <html lang> attribute. English is the fallback. The tester
// record sent to the inbox stays in English either way.
const STRINGS = {
 "en": { "soon": "The Windows Version Is In Development And Will Be Released Soon.",
  "pickFirst": "Pick Your Version Above First.", "nameFirst": "Type Your Name First.",
  "emailFirst": "Type Your Email First.",
  "emailBad": "That Email Does Not Look Right. Check It And Try Again.",
  "socialPick": "Pick The Social Platform For That Tag, Or Clear The Tag.",
  "codeFirst": "Type Your Tester Code First.", "codeGood": "Code Good. Your Download Is Starting Shortly.",
  "macOnly": "That Code Covers The Mac Version, So The Mac Download Is Starting Shortly.",
  "winOnly": "That Code Covers The Windows Version, So The Windows Download Is Starting Shortly.",
  "codeBad": "That Code Does Not Look Right. Check It And Try Again." },
 "es": { "soon": "La Versión De Windows Está En Desarrollo Y Saldrá Pronto.",
  "pickFirst": "Primero Elige Tu Versión Arriba.", "nameFirst": "Primero Escribe Tu Nombre.",
  "emailFirst": "Primero Escribe Tu Correo.",
  "emailBad": "Ese Correo No Se Ve Bien. Revísalo E Inténtalo De Nuevo.",
  "socialPick": "Elige La Plataforma Social Para Ese Usuario, O Borra El Usuario.",
  "codeFirst": "Primero Escribe Tu Código De Probador.", "codeGood": "Código Correcto. Tu Descarga Empezará En Breve.",
  "macOnly": "Ese Código Cubre La Versión Para Mac, Así Que La Descarga Para Mac Empezará En Breve.",
  "winOnly": "Ese Código Cubre La Versión Para Windows, Así Que La Descarga Para Windows Empezará En Breve.",
  "codeBad": "Ese Código No Se Ve Bien. Revísalo E Inténtalo De Nuevo." },
 "fr": { "soon": "La Version Windows Est En Développement Et Sortira Bientôt.",
  "pickFirst": "Choisissez D'Abord Votre Version Ci-Dessus.", "nameFirst": "Entrez D'Abord Votre Nom.",
  "emailFirst": "Entrez D'Abord Votre E-Mail.",
  "emailBad": "Cet E-Mail Ne Semble Pas Correct. Vérifiez-Le Et Réessayez.",
  "socialPick": "Choisissez La Plateforme Sociale Pour Ce Pseudo, Ou Effacez Le Pseudo.",
  "codeFirst": "Entrez D'Abord Votre Code De Testeur.", "codeGood": "Code Correct. Votre Téléchargement Commence Dans Un Instant.",
  "macOnly": "Ce Code Couvre La Version Mac, Donc Le Téléchargement Mac Commence Dans Un Instant.",
  "winOnly": "Ce Code Couvre La Version Windows, Donc Le Téléchargement Windows Commence Dans Un Instant.",
  "codeBad": "Ce Code Ne Semble Pas Correct. Vérifiez-Le Et Réessayez." },
 "de": { "soon": "Die Windows Version Ist In Entwicklung Und Erscheint Bald.",
  "pickFirst": "Wähle Zuerst Oben Deine Version.", "nameFirst": "Gib Zuerst Deinen Namen Ein.",
  "emailFirst": "Gib Zuerst Deine E-Mail Ein.",
  "emailBad": "Diese E-Mail Sieht Nicht Richtig Aus. Prüfe Sie Und Versuch Es Noch Einmal.",
  "socialPick": "Wähle Die Social Plattform Für Diesen Tag, Oder Lösche Den Tag.",
  "codeFirst": "Gib Zuerst Deinen Tester-Code Ein.", "codeGood": "Code Gut. Dein Download Startet Gleich.",
  "macOnly": "Dieser Code Deckt Die Mac Version Ab, Also Startet Der Mac Download Gleich.",
  "winOnly": "Dieser Code Deckt Die Windows Version Ab, Also Startet Der Windows Download Gleich.",
  "codeBad": "Dieser Code Sieht Nicht Richtig Aus. Prüfe Ihn Und Versuch Es Noch Einmal." },
 "pt": { "soon": "A Versão Para Windows Está Em Desenvolvimento E Será Lançada Em Breve.",
  "pickFirst": "Escolha Primeiro A Sua Versão Acima.", "nameFirst": "Digite Primeiro O Seu Nome.",
  "emailFirst": "Digite Primeiro O Seu E-Mail.",
  "emailBad": "Esse E-Mail Não Parece Certo. Confira E Tente De Novo.",
  "socialPick": "Escolha A Plataforma Social Desse Usuário, Ou Apague O Usuário.",
  "codeFirst": "Digite Primeiro O Seu Código De Testador.", "codeGood": "Código Certo. Seu Download Começará Em Breve.",
  "macOnly": "Esse Código Cobre A Versão Para Mac, Então O Download Para Mac Começará Em Breve.",
  "winOnly": "Esse Código Cobre A Versão Para Windows, Então O Download Para Windows Começará Em Breve.",
  "codeBad": "Esse Código Não Parece Certo. Confira E Tente De Novo." },
 "it": { "soon": "La Versione Windows È In Sviluppo E Uscirà Presto.",
  "pickFirst": "Prima Scegli La Tua Versione Qui Sopra.", "nameFirst": "Prima Inserisci Il Tuo Nome.",
  "emailFirst": "Prima Inserisci La Tua Email.",
  "emailBad": "Quella Email Non Sembra Giusta. Controllala E Riprova.",
  "socialPick": "Scegli La Piattaforma Social Per Quel Tag, Oppure Cancella Il Tag.",
  "codeFirst": "Prima Inserisci Il Tuo Codice Tester.", "codeGood": "Codice Giusto. Il Tuo Download Partirà A Breve.",
  "macOnly": "Quel Codice Copre La Versione Mac, Quindi Il Download Per Mac Partirà A Breve.",
  "winOnly": "Quel Codice Copre La Versione Windows, Quindi Il Download Per Windows Partirà A Breve.",
  "codeBad": "Quel Codice Non Sembra Giusto. Controllalo E Riprova." }
};
const S = STRINGS[document.documentElement.lang] || STRINGS.en;
const FILES = {
  mac: "https://github.com/brockbrownorg/daylink/releases/download/v0.9/DayLink-0.9-Mac.pkg",
  win: "https://github.com/brockbrownorg/daylink/releases/download/v0.9/DayLink-0.9-Windows.exe"
};
// A random Tester ID ties this person's inbox record to
// their Google Analytics activity. Names and emails never
// go to Google Analytics, only this anonymous ID does.
function testerId(){
  try {
    let t = localStorage.getItem("daylink-beta-tid");
    if (!t){
      const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
      t = "DL-";
      for (let i = 0; i < 5; i++) t += chars[Math.floor(Math.random() * chars.length)];
      localStorage.setItem("daylink-beta-tid", t);
    }
    return t;
  } catch (e) { return "DL-UNKNOWN"; }
}
const TID = testerId();
if (window.gtag){
  gtag("set", "user_properties", { tester_id: TID });
  // Computer and browser details the page can read, sent
  // once per visit so downloads and tries can be studied
  // by setup. Google Analytics adds OS, browser, screen
  // size, language and location on its own.
  const nav = window.navigator || {};
  const conn = nav.connection || {};
  gtag("event", "tester_context", {
    tester_id: TID,
    cpu_cores: nav.hardwareConcurrency || 0,
    device_memory_gb: nav.deviceMemory || 0,
    touch_points: nav.maxTouchPoints || 0,
    connection_type: conn.effectiveType || "unknown",
    viewport: window.innerWidth + "x" + window.innerHeight
  });
}
function attempt(result){
  if (window.gtag){
    gtag("event", "code_attempt", { tester_id: TID, result: result, platform: version || "none" });
  }
}

const $ = id => document.getElementById(id);
let version = null;
function pick(v){
  version = v;
  if (window.gtag) gtag("event", "platform_select", { tester_id: TID, platform: v === "win" ? "windows" : "mac" });
  $("card-mac").classList.toggle("sel", v === "mac");
  $("card-win").classList.toggle("sel", v === "win");
}
$("card-mac").addEventListener("click", () => pick("mac"));
$("card-win").addEventListener("click", () => pick("win"));
// Mac starts out selected: it is the build beta testers are downloading.
// Set directly, without firing the platform_select event (that one counts taps).
version = "mac";
$("card-mac").classList.add("sel");

async function sha256(text){
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
function setWinLocked(locked){
  const card = $("card-win");
  card.classList.toggle("locked", locked);
}
function setMacLocked(locked){
  const card = $("card-mac");
  card.classList.toggle("locked", locked);
}
function startDownload(scope){
  const a = document.createElement("a");
  a.href = FILES[version];
  a.setAttribute("download", "");
  document.body.appendChild(a);
  a.click();
  a.remove();
  if (window.gtag){
    gtag("event", "download", {
      tester_id: TID,
      platform: version,
      access: scope === "mac" ? "code_mac_only" : scope === "win" ? "code_win_only" : "code_full",
      file_name: FILES[version].split("/").pop()
    });
  }
  $("result").style.display = "block";
}
// Collect the tester's name and email to the DayOne inbox.
// Sent alongside the download, never awaited: a slow or
// failed send must not delay the download itself.
function socialValues(){
  const platformEl = $("tsocialPlatform");
  const handleEl = $("tsocialHandle");
  const platform = platformEl ? platformEl.value.trim() : "";
  let handle = handleEl ? handleEl.value.trim() : "";
  handle = handle.replace(/^@+/, "").replace(/\s+/g, "");
  return { platform: platform, handle: handle, tag: handle ? "@" + handle : "" };
}
async function collect(scope){
  const name = $("tname").value.trim();
  const email = $("temail").value.trim();
  const social = socialValues();
  try { localStorage.setItem("daylink-beta-tester", JSON.stringify({ name, email, social_platform: social.platform, social_handle: social.tag })); } catch (e) {}
  try {
    await fetch("https://formsubmit.co/ajax/2a2a5c6183541303911af1c1d3eb4195", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        name: name,
        email: email,
        social_platform: social.platform,
        social_handle: social.tag,
        tester_id: TID,
        platform: version === "win" ? "Windows" : "Mac",
        access: scope === "mac" ? "Mac only code" : scope === "win" ? "Windows only code" : "Full code",
        _subject: "DayLink Beta Download: " + name + (version === "win" ? " (Windows)" : " (Mac)"),
        _template: "table"
      })
    });
  } catch (e) {}
}
async function download(){
  const val = $("code").value.trim().toLowerCase();
  const msg = $("msg");
  if (!version){
    attempt("no_platform");
    msg.className = "msg err"; msg.textContent = S.pickFirst; return;
  }
  const tname = $("tname").value.trim();
  const temail = $("temail").value.trim();
  if (!tname){ attempt("missing_name"); msg.className = "msg err"; msg.textContent = S.nameFirst; return; }
  if (!temail){ attempt("missing_email"); msg.className = "msg err"; msg.textContent = S.emailFirst; return; }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(temail)){ attempt("bad_email"); msg.className = "msg err"; msg.textContent = S.emailBad; return; }
  const socialCheck = socialValues();
  if (socialCheck.handle && !socialCheck.platform){ attempt("social_no_platform"); msg.className = "msg err"; msg.textContent = S.socialPick; return; }
  if (!val){ attempt("missing_code"); msg.className = "msg err"; msg.textContent = S.codeFirst; return; }
  const hash = await sha256(val);
  if (CODE_HASHES.includes(hash)){
    setWinLocked(false);
    setMacLocked(false);
    msg.className = "msg ok";
    msg.textContent = S.codeGood;
    attempt("success");
    collect("full");
    startDownload("full");
  } else if (MAC_ONLY_HASHES.includes(hash)){
    setWinLocked(true);
    setMacLocked(false);
    if (version !== "mac") pick("mac");
    msg.className = "msg ok";
    msg.textContent = S.macOnly;
    attempt("success");
    collect("mac");
    startDownload("mac");
  } else if (WIN_ONLY_HASHES.includes(hash)){
    setMacLocked(true);
    setWinLocked(false);
    if (version !== "win") pick("win");
    msg.className = "msg ok";
    msg.textContent = S.winOnly;
    attempt("success");
    collect("win");
    startDownload("win");
  } else {
    attempt("bad_code");
    msg.className = "msg err";
    msg.textContent = S.codeBad;
  }
}
$("downloadBtn").addEventListener("click", download);
$("code").addEventListener("keydown", e => { if (e.key === "Enter") download(); });
// Prefill a returning tester's details.
try {
  const saved = JSON.parse(localStorage.getItem("daylink-beta-tester") || "null");
  if (saved){
    $("tname").value = saved.name || ""; $("temail").value = saved.email || "";
    if (saved.social_platform && $("tsocialPlatform")) $("tsocialPlatform").value = saved.social_platform;
    if (saved.social_handle && $("tsocialHandle")) $("tsocialHandle").value = String(saved.social_handle).replace(/^@+/, "");
  }
} catch (e) {}

// The background circles stay fixed while the page scrolls
// over them, fading out across the first stretch of scroll.
(function(){
  const fx = document.querySelector(".bgfx");
  if (!fx) return;
  let ticking = false;
  function fade(){
    const y = window.scrollY || 0;
    fx.style.opacity = String(Math.max(0.2, 0.45 - (y / 500) * 0.25));
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking){ ticking = true; requestAnimationFrame(fade); }
  }, { passive: true });
  fade();
})();

// Through the goggles video: try to start it with its music
// playing at 15 percent volume. Browsers often refuse sound
// on autoplay, so if that is blocked the video starts muted
// and the music comes on at the first tap or click anywhere.
const gogglesVid = document.getElementById("gogglesvid");
if (gogglesVid){
  gogglesVid.volume = 0.15;
  const started = gogglesVid.play();
  if (started && started.catch){
    started.catch(() => {
      gogglesVid.muted = true;
      gogglesVid.play().catch(() => {});
      document.addEventListener("pointerdown", () => {
        gogglesVid.muted = false;
        gogglesVid.volume = 0.15;
      }, { once: true });
    });
  }
}
