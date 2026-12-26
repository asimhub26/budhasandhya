const $ = id => document.getElementById(id);
const track = $("track"), modal = $("modal");

$("year").textContent = new Date().getFullYear();
$("mail").textContent = CONFIG.CONTACT_EMAIL;
$("mail").href = "mailto:" + CONFIG.CONTACT_EMAIL;

// মোবাইল মেনু
const menu = $("menu"), menuBtn = document.querySelector(".menu-btn");
function setMenu(open) { menu.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); }
menuBtn.onclick = () => setMenu(!menu.classList.contains("open"));
menu.onclick = e => { if (e.target.closest("a,button")) setMenu(false); };

function showModal(title, body) { $("mTitle").textContent = title; $("mBody").textContent = body; modal.showModal(); }
$("loginBtn").onclick = () => { location.href = "login.html"; };

// textContent ব্যবহার করা হয়েছে, যাতে Sheet-এর লেখা থেকে script চলতে না পারে
function el(tag, text, cls) { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; }

function card(m) {
  const b = el("button", "", "card"), p = el("div", "", "photo");
  if (m.photo) { const img = el("img"); img.src = m.photo; img.alt = m.name; img.loading = "lazy"; p.append(img); }
  else p.textContent = [...m.role][0];
  b.append(p, el("strong", m.name), el("em", m.role), el("span", m.intro), el("i", "Read more...", "more"));
  b.onclick = () => { location.href = "member.html?id=" + encodeURIComponent(m.id); };
  return b;
}

async function loadMembers() {
  try {
    let list = DEMO_MEMBERS;
    if (CONFIG.API_URL) {
      const res = await fetch(CONFIG.API_URL + "?action=featuredMembers");
      const json = await res.json();
      if (!json.ok) throw new Error(json.error);
      list = json.data;
    }
    track.replaceChildren(...list.map(card));
    $("status").textContent = list.length ? (CONFIG.API_URL ? "" : "এখন নমুনা তথ্য দেখানো হচ্ছে।") : "এখনও কোনও সদস্য বাছাই করা হয়নি।";
    updateArrows();
  } catch (err) {
    console.error(err);
    $("status").textContent = "সদস্যদের তালিকা আনা গেল না। পাতাটি আবার খুলুন।";
  }
}

// Carousel: arrow, mouse drag (touch ও trackpad browser নিজেই সামলায়)
function updateArrows() {
  $("prev").disabled = track.scrollLeft < 5;
  $("next").disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 5;
}
const slide = dir => track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: "smooth" });
$("prev").onclick = () => slide(-1);
$("next").onclick = () => slide(1);
track.addEventListener("scroll", updateArrows, { passive: true });
addEventListener("resize", updateArrows);

let startX = null, startLeft = 0, moved = false;
track.addEventListener("pointerdown", e => {
  moved = false;
  if (e.pointerType !== "mouse" || e.button !== 0) return;
  startX = e.clientX; startLeft = track.scrollLeft;
});
addEventListener("pointermove", e => {
  if (startX === null) return;
  const dx = e.clientX - startX;
  if (Math.abs(dx) > 6) { moved = true; track.classList.add("drag"); }
  if (moved) track.scrollLeft = startLeft - dx;
});
addEventListener("pointerup", () => { startX = null; track.classList.remove("drag"); });
// drag করার পর ভুল করে card খুলে না যায়
track.addEventListener("click", e => { if (moved && e.detail) { e.stopPropagation(); e.preventDefault(); } }, true);

loadMembers();
