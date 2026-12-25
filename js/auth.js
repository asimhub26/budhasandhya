const GOOGLE_CLIENT_ID = "425374599265-negvovvdgqb4b92ite5b3v79st4tt7c7.apps.googleusercontent.com";
const $ = id => document.getElementById(id);
let idToken = "";   // শুধু memory-তে থাকে; refresh করলে আবার sign in

const TEXT = {
  visitor: "সদস্য হতে নিচের আবেদনটি পূরণ করুন।",
  pending: "আপনার আবেদন Super Admin-এর বিবেচনায় আছে।",
  rejected: "আগের আবেদন গৃহীত হয়নি। চাইলে আবার আবেদন করুন।",
  member: "স্বাগতম! আপনি অনুমোদিত সদস্য। ",
  inactive: "আপনার account এখন নিষ্ক্রিয়।",
  super_admin: "স্বাগতম, Super Admin।"
};

async function api(action, extra) {
  const res = await fetch(CONFIG.API_URL, { method: "POST", body: JSON.stringify({ action, idToken, ...extra }) });
  const json = await res.json();
  if (!json.ok) throw new Error(json.error);
  return json.data;
}

async function run(task) {
  $("send").disabled = true;
  try { await task(); }
  catch (err) { $("msg").textContent = err.message; }
  finally { $("send").disabled = false; }
}

function show(role) {
  $("msg").textContent = TEXT[role];
  $("form").hidden = !(role === "visitor" || role === "rejected");
}

function add(parent, tag, text, cls) {
  const n = document.createElement(tag);
  n.textContent = text; n.className = cls || "";
  parent.append(n);
  return n;
}

function renderRequests(list) {
  const box = $("requests") || add($("admin"), "div", "");
  box.id = "requests";
  box.replaceChildren();
  add(box, "p", list.length ? "অপেক্ষমাণ আবেদন: " + list.length : "কোনও অপেক্ষমাণ আবেদন নেই।");
  list.forEach(r => {
    const d = add(box, "div", "", "req");
    add(d, "p", `${r.name} (${r.designation})`);
    add(d, "p", r.email);
    add(d, "p", r.message);
    [["approved", "Approve"], ["rejected", "Reject"]].forEach(([decision, label]) => {
      const b = add(d, "button", label, "btn");
      b.onclick = () => run(async () => {
        d.querySelectorAll("button").forEach(x => x.disabled = true);
        renderRequests(await api("review", { requestId: r.id, decision }));
      });
    });
  });
}

function initGoogle() {
  google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback: response => run(async () => {
      idToken = response.credential;
      $("msg").textContent = "যাচাই হচ্ছে…";
      $("admin").replaceChildren();
      sessionStorage.setItem("idToken", idToken);
      const me = await api("me");
      show(me.role);
      if (me.role === "member" || me.role === "super_admin") {
        const a = add($("admin"), "a", "আমার Dashboard খুলুন", "btn");
        a.href = "dashboard.html";
      }
      if (me.role === "super_admin") {
        const a = add($("admin"), "a", "Admin Panel খুলুন", "btn");
        a.href = "admin.html";
      }
      $("name").value = me.name;
      if (me.role === "super_admin") renderRequests(await api("listRequests"));
      
    })
  });
  google.accounts.id.renderButton($("gbtn"), { theme: "filled_black", shape: "pill", size: "large" });
}

$("send").onclick = () => run(async () => {
  const data = await api("requestMembership", {
    name: $("name").value, designation: $("designation").value, message: $("message").value
  });
  show(data.role);
});
