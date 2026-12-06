/* =====================================================================
   Himalayan Computer Institute - shared site script
   ---------------------------------------------------------------------
   This ONE file controls the things that repeat on every page:
   phone numbers, branch addresses, the top menu, the footer and the
   WhatsApp button. Change them here once and all 5 pages update.
   ===================================================================== */

/* ======================= 1. EDIT YOUR DETAILS HERE ======================= */
const SITE = {
  name: "Himalayan Computer Institute",
  tagline: "Computer & Skill Development Center",
  certification: "ISO 9001:2015 Certified | Registered under MSME, Govt. of India",

  // Phone numbers: write the 10-digit number only (no +91, no spaces).
  // The FIRST number is the main number and is also used for WhatsApp.
  phones: ["7895682649", "9897715482"],
  countryCode: "91",

  // Branches: change "street" to update an address everywhere.
  city: "Dehradun",
  state: "Uttarakhand",
  branches: [
    { label: "Branch 1", street: "Bhagirathipuram, Banjarawala" },
    { label: "Branch 2", street: "Madhur Vihar, near Bengali Kothi" },
    { label: "Branch 3", street: "Madhur Vihar, right next to Branch 2" }
  ],

  logo: "images/logo.png",

  // Top menu (label + page file). Add or remove pages here.
  nav: [
    { label: "Home",    href: "index.html",   page: "home" },
    { label: "About",   href: "about.html",   page: "about" },
    { label: "Courses", href: "courses.html", page: "courses" },
    { label: "Reviews", href: "reviews.html", page: "reviews" },
    { label: "Contact", href: "contact.html", page: "contact" }
  ],

  // Courses listed in the footer (label + link to its details).
  footerCourses: [
    { label: "Basic Computer",    href: "courses.html#basic-computer" },
    { label: "Advanced Computer", href: "courses.html#advance-computer" },
    { label: "Tally Prime",       href: "courses.html#tally-prime" },
    { label: "Stock Market",      href: "courses.html#stock-market" },
    { label: "Digital Marketing", href: "courses.html#digital-marketing" },
    { label: "AI Full Course",    href: "courses.html#ai-full-course" }
  ]
};
/* ===================== END OF THE PART YOU NORMALLY EDIT ===================== */


/* ---------- Helper functions (no need to edit) ---------- */
const mainPhone = SITE.phones[0];
const phoneText = n => "+" + SITE.countryCode + " " + n.slice(0, 5) + " " + n.slice(5);   // 78956 82649
const telLink   = n => "tel:+" + SITE.countryCode + n;
const waLink    = text => "https://wa.me/" + SITE.countryCode + mainPhone + (text ? "?text=" + encodeURIComponent(text) : "");
const fullAddress = b => b.street + ", " + SITE.city;
const mapLink   = b => "https://www.google.com/maps/search/?api=1&query=" +
                       encodeURIComponent(SITE.name + ", " + fullAddress(b));
const esc = s => String(s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
const DEFAULT_WA_TEXT = "Hello, I want to know about your courses.";

/* ---------- Header (top bar + menu) ---------- */
function buildHeader() {
  const current = document.body.dataset.page;
  const links = SITE.nav.map(item =>
    '<li><a href="' + item.href + '"' + (item.page === current ? ' class="active" aria-current="page"' : "") + ">" + esc(item.label) + "</a></li>"
  ).join("");
  const phones = SITE.phones.map(n => '<a href="' + telLink(n) + '">📞 ' + phoneText(n) + "</a>").join("");

  return (
    '<div class="topbar"><div class="container topbar-inner">' +
      '<div class="topbar-phones">' + phones + "</div>" +
      "<div>" + esc(SITE.tagline) + "</div>" +
    "</div></div>" +
    '<header class="site-header"><div class="container nav">' +
      '<a class="brand" href="index.html" aria-label="' + esc(SITE.name) + ' - Home">' +
        '<img src="' + SITE.logo + '" alt="' + esc(SITE.name) + ' logo" width="46" height="46">' +
        "<span>" + esc(SITE.name) + "</span>" +
      "</a>" +
      '<button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="menu">☰</button>' +
      '<nav aria-label="Main menu"><ul id="menu">' + links +
        '<li><a class="btn btn-small" href="' + telLink(mainPhone) + '">Call Now</a></li>' +
      "</ul></nav>" +
    "</div></header>"
  );
}

/* ---------- Footer (same on every page) ---------- */
function buildFooter() {
  const quick = SITE.nav.map(i => '<a href="' + i.href + '">' + esc(i.label) + "</a>").join("");
  const courses = SITE.footerCourses.map(c => '<a href="' + c.href + '">' + esc(c.label) + "</a>").join("");
  const branches = SITE.branches.map(b =>
    "<p><strong>" + esc(b.label) + ":</strong><br>" + esc(fullAddress(b)) + "</p>"
  ).join("");
  const phones = SITE.phones.map(n => '<a href="' + telLink(n) + '">📞 ' + phoneText(n) + "</a>").join("");

  return (
    '<footer class="site-footer"><div class="container footer-grid">' +
      '<div><h4>' + esc(SITE.name) + "</h4><p>" + esc(SITE.tagline) + "</p>" +
        '<div class="footer-phones">' + phones + '<a href="' + waLink(DEFAULT_WA_TEXT) + '" target="_blank" rel="noopener">💬 Chat on WhatsApp</a></div></div>' +
      "<div><h4>Our Branches</h4>" + branches + "</div>" +
      "<div><h4>Courses</h4>" + courses + "</div>" +
      "<div><h4>Quick Links</h4>" + quick + "</div>" +
    "</div>" +
    '<div class="footer-bottom"><div class="container">© <span>' + new Date().getFullYear() + "</span> " +
      esc(SITE.name) + " · " + esc(SITE.certification) + "</div></div></footer>" +
    '<a class="wa-float" href="' + waLink(DEFAULT_WA_TEXT) + '" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">💬 WhatsApp</a>'
  );
}

/* ---------- Google (SEO) data: built from the details above ---------- */
function addStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": SITE.branches.map(b => ({
      "@type": "EducationalOrganization",
      name: SITE.name + " - " + b.label,
      description: "Computer institute in " + SITE.city + " - " + SITE.tagline,
      telephone: SITE.phones.map(n => "+" + SITE.countryCode + n),
      address: {
        "@type": "PostalAddress",
        streetAddress: b.street,
        addressLocality: SITE.city,
        addressRegion: SITE.state,
        addressCountry: "IN"
      }
    }))
  };
  const s = document.createElement("script");
  s.type = "application/ld+json";
  s.textContent = JSON.stringify(data);
  document.head.appendChild(s);
}

/* ---------- Build the shared parts and wire up buttons ---------- */
document.getElementById("site-header").innerHTML = buildHeader();
document.getElementById("site-footer").innerHTML = buildFooter();
addStructuredData();

// Mobile menu button
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

// Any element with  data-call  becomes a click-to-call link (main number)
document.querySelectorAll("[data-call]").forEach(el => { el.href = telLink(mainPhone); });

// Any element with  data-wa="message"  becomes a WhatsApp link with that message
document.querySelectorAll("[data-wa]").forEach(el => {
  el.href = waLink(el.dataset.wa || DEFAULT_WA_TEXT);
  el.target = "_blank";
  el.rel = "noopener";
});

// <div data-phone-list></div>  -> list of both phone numbers (click-to-call)
document.querySelectorAll("[data-phone-list]").forEach(el => {
  el.innerHTML = SITE.phones.map((n, i) =>
    '<a class="phone-link" href="' + telLink(n) + '">📞 ' + phoneText(n) + (i === 0 ? " (Main)" : "") + "</a>"
  ).join("");
});

// <div data-branch-list></div> -> the three branch cards (contact page)
document.querySelectorAll("[data-branch-list]").forEach(el => {
  el.innerHTML = SITE.branches.map(b =>
    '<article class="branch-card"><h3>📍 ' + esc(b.label) + "</h3>" +
      "<p>" + esc(fullAddress(b)) + "</p>" +
      '<a class="text-link" href="' + mapLink(b) + '" target="_blank" rel="noopener">Open in Google Maps →</a>' +
    "</article>"
  ).join("");
});

// <select data-branch-select></select> -> branch options in the enquiry form
document.querySelectorAll("[data-branch-select]").forEach(el => {
  el.innerHTML = '<option value="Any branch">Any branch</option>' +
    SITE.branches.map(b => "<option>" + esc(b.label + " - " + b.street) + "</option>").join("");
});

/* ---------- Enquiry form: opens WhatsApp with the details filled in ----------
   GitHub Pages has no server, so the form sends the enquiry to your
   WhatsApp number. (To receive emails instead, see README.md.) */
const form = document.getElementById("enquiry-form");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const v = id => form.elements[id].value.trim();
    const msg =
      "Hello, I have an enquiry." +
      "\nName: " + v("name") +
      "\nPhone: " + v("phone") +
      "\nCourse: " + v("course") +
      "\nBranch: " + v("branch") +
      (v("message") ? "\nMessage: " + v("message") : "");
    window.open(waLink(msg), "_blank", "noopener");
  });
}
