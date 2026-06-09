/* ---------- Year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Sticky nav state ---------- */
const nav = document.getElementById("nav");
const onScroll = () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 8);
};
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- Mobile menu ---------- */
const toggle = document.getElementById("navToggle");
const menu = document.getElementById("mobileMenu");

const setMenu = (open) => {
  toggle.setAttribute("aria-expanded", String(open));
  menu.hidden = !open;
  menu.classList.toggle("is-open", open);
};

toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  setMenu(open);
});

menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => setMenu(false))
);

window.addEventListener("resize", () => {
  if (window.innerWidth > 720) setMenu(false);
});

/* ---------- Reveal on scroll ---------- */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

/* ---------- Contact form (FormSubmit) ----------
   Sends enquiries straight to your inbox. No backend needed.
   Change CONTACT_EMAIL when your VentraIP / Google Workspace
   address is live — then submit once and click the activation
   link FormSubmit emails you (one-time setup).
------------------------------------------------------------ */
const CONTACT_EMAIL = "ikrconsultancy1@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_EMAIL)}`;

const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
const submitBtn = document.getElementById("formSubmit");
const defaultBtnLabel = submitBtn.textContent;

const showNote = (text, type = "success") => {
  note.textContent = text;
  note.hidden = false;
  note.classList.remove("is-error", "is-success");
  note.classList.add(type === "error" ? "is-error" : "is-success");
};

const setSubmitting = (busy) => {
  submitBtn.disabled = busy;
  submitBtn.classList.toggle("is-loading", busy);
  submitBtn.textContent = busy ? "Sending…" : defaultBtnLabel;
};

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const name = (data.get("name") || "").toString().trim();
  const email = (data.get("email") || "").toString().trim();
  const company = (data.get("company") || "").toString().trim();
  const project = (data.get("project") || "").toString().trim();
  const message = (data.get("message") || "").toString().trim();
  const honey = (data.get("_honey") || "").toString().trim();

  if (honey) return;

  if (!name || !email) {
    showNote("Please add your name and email so I can get back to you.", "error");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showNote("That email address doesn't look right — double-check it.", "error");
    return;
  }

  setSubmitting(true);
  note.hidden = true;

  const payload = {
    name,
    email,
    company: company || "(not provided)",
    project: project || "(not selected)",
    message: message || "(no message)",
    _subject: `IKR Consultancy enquiry — ${project || "New project"} (${name})`,
    _replyto: email,
    _template: "table",
    _captcha: "false",
  };

  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const body = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(body.message || "Something went wrong sending your message.");
    }

    form.reset();
    showNote("Message sent — I'll reply within 1 business day.");
  } catch {
    showNote(
      "Couldn't send right now. Email me directly at " + CONTACT_EMAIL + " or call 0477 271 098.",
      "error"
    );
  } finally {
    setSubmitting(false);
  }
});
