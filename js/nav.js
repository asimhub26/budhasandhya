// সব page-এর উপরের menu bar (homepage-এ আগে থেকেই আছে)
(() => {
  if (document.querySelector("header.nav")) return;
  const root = new URL("../", document.currentScript.src).href;
  const links = [["index.html", "Home"], ["index.html#about", "About Us"], ["index.html#contact", "Contact Us"],
    ["index.html#we-are", "We Are"], ["index.html#our-space", "Our Space"], ["classics.html", "চিরায়ত সাহিত্য"], ["notices.html", "Notification"], ["login.html", "Login"]];
  const header = document.createElement("header");
  header.className = "nav";
  header.innerHTML = '<a class="brand"><svg viewBox="0 0 48 48" aria-hidden="true"><path class="flame" d="M24 4c7 9 7 17 0 20-7-3-7-11 0-20z" fill="#ffc766"/><path d="M6 27h36c-2 9-9 12-18 12S8 36 6 27zM20 39h8l5 6H15z" fill="#c9953f"/></svg><span>বুধসন্ধ্যা</span></a><button class="menu-btn" aria-expanded="false">মেনু</button><nav id="menu"></nav>';
  header.querySelector(".brand").href = root + "index.html";
  const menu = header.querySelector("nav"), toggle = header.querySelector(".menu-btn");
  links.forEach(([path, text]) => {
    const a = document.createElement("a");
    a.href = root + path; a.textContent = text; menu.append(a);
  });
  toggle.onclick = () => toggle.setAttribute("aria-expanded", menu.classList.toggle("open"));
  document.body.prepend(header);
  document.body.style.paddingTop = "80px";

  // আগের page-এ ফেরার বোতাম; আগের কোনও page না থাকলে homepage-এ যায়
  const back = document.createElement("button");
  back.type = "button";
  back.textContent = "← Back";
  back.style.cssText = "position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom, 0px));z-index:20;padding:6px 18px;border:1px solid #c9953f;border-radius:30px;background:rgba(10,10,16,.92);box-shadow:0 6px 18px rgba(0,0,0,.6)";
  back.onclick = () => {
    if (history.length > 1) history.back();
    else location.href = root + "index.html";
  };
  document.body.append(back);
  document.body.style.paddingBottom = "70px";
})();
