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
const FILES = {
  mac: "https://github.com/brockbrownorg/daylink/releases/download/v0.9/DayLink-0.9-Mac.zip",
  win: "https://github.com/brockbrownorg/daylink/releases/download/v0.9/DayLink-0.9-Windows.exe"
};
let version = null, winTapped = false;

const $ = id => document.getElementById(id);
function soonMessage(){
  const msg = $("msg");
  msg.className = "msg";
  msg.textContent = "The Windows Version Is In Development And Will Be Released Soon.";
}
function pick(v){
  if (v === "win"){
    winTapped = true;
    soonMessage();
    return;
  }
  version = "mac";
  $("card-mac").classList.add("sel");
  $("card-win").classList.remove("sel");
}
$("card-mac").addEventListener("click", () => pick("mac"));
$("card-win").addEventListener("click", () => pick("win"));

async function sha256(text){
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
function setWinLocked(locked){
  const card = $("card-win");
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
      platform: version,
      access: scope === "mac" ? "code_mac_only" : "code_full",
      file_name: FILES[version].split("/").pop()
    });
  }
  $("result").style.display = "block";
}
async function download(){
  const val = $("code").value.trim().toLowerCase();
  const msg = $("msg");
  if (!version){
    if (winTapped){ soonMessage(); return; }
    msg.className = "msg err"; msg.textContent = "Pick Your Version Above First."; return;
  }
  if (!val){ msg.className = "msg err"; msg.textContent = "Type Your Tester Code First."; return; }
  const hash = await sha256(val);
  if (CODE_HASHES.includes(hash)){
    setWinLocked(false);
    msg.className = "msg ok";
    msg.textContent = "Code Good. Your Download Is Starting.";
    startDownload("full");
  } else if (MAC_ONLY_HASHES.includes(hash)){
    setWinLocked(true);
    if (version !== "mac") pick("mac");
    msg.className = "msg ok";
    msg.textContent = "That Code Covers The Mac Version, So The Mac Download Is Starting.";
    startDownload("mac");
  } else {
    msg.className = "msg err";
    msg.textContent = "That Code Does Not Look Right. Check It And Try Again.";
  }
}
$("downloadBtn").addEventListener("click", download);
$("code").addEventListener("keydown", e => { if (e.key === "Enter") download(); });
