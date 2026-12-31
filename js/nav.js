// সব page-এর থিম, উপরের menu, Back বোতাম ও footer
(() => {
  const root = new URL("../", document.currentScript.src).href;
  const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);
  if (!document.querySelector('link[href*="theme.css"]'))
    document.head.append(make("link", { rel: "stylesheet", href: root + "css/theme.css?v=1" }));

  // প্রথম পাতায় header আগে থেকেই আছে
  if (!document.querySelector("header.nav")) {
    const links = [["index.html", "Home"], ["index.html#about", "About Us"], ["index.html#contact", "Contact Us"],
      ["index.html#we-are", "We Are"], ["index.html#our-space", "Our Space"], ["classics.html", "চিরায়ত সাহিত্য"], ["notices.html", "Notification"], ["login.html", "Login"]];
    const header = make("header", { className: "nav" });
    header.innerHTML = '<button type="button" class="back" aria-label="আগের পাতায় ফিরুন">←</button><a class="brand"><svg viewBox="0 0 48 48" aria-hidden="true"><path class="flame" d="M24 4c7 9 7 17 0 20-7-3-7-11 0-20z"/><path d="M6 27h36c-2 9-9 12-18 12S8 36 6 27zM20 39h8l5 6H15z" fill="#c9953f"/></svg><span>বুধসন্ধ্যা</span></a><button class="menu-btn" aria-expanded="false">মেনু</button><nav id="menu"></nav>';
    header.querySelector(".brand").href = root + "index.html";
    const menu = header.querySelector("nav"), toggle = header.querySelector(".menu-btn");
    links.forEach(([path, text]) => menu.append(make("a", { href: root + path, textContent: text })));
    toggle.onclick = () => toggle.setAttribute("aria-expanded", menu.classList.toggle("open"));
    header.querySelector(".back").onclick = () => {
      if (history.length > 1) history.back();
      else location.href = root + "index.html";
    };
    document.body.prepend(header);
    document.body.style.paddingTop = "80px";
  }

  let footer = document.querySelector("footer");
  if (!footer) { footer = make("footer"); document.body.append(footer); }
  const nav = make("nav");
  [["index.html", "Home"], ["index.html#our-space", "Our Space"], ["classics.html", "চিরায়ত সাহিত্য"], ["notices.html", "Notification"], ["login.html", "Login"]]
    .forEach(([path, text]) => nav.append(make("a", { href: root + path, textContent: text })));
  footer.replaceChildren(make("strong", { textContent: "বুধসন্ধ্যা" }),
    make("div", { textContent: "একটি নির্ভেজাল সাংস্কৃতিক আড্ডা। আমাদের দরজা হাট করে খোলা।" }), nav);
  if (typeof CONFIG !== "undefined" && CONFIG.CONTACT_EMAIL)
    footer.append(make("a", { href: "mailto:" + CONFIG.CONTACT_EMAIL, textContent: CONFIG.CONTACT_EMAIL }));
  footer.append(make("small", { textContent: "© " + new Date().getFullYear() + " বুধসন্ধ্যা" }));
})();
