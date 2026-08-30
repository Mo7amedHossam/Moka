// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Scroll reveal
const revealTargets = document.querySelectorAll(
  ".menu-card, .testimonial-card, .about-text, .about-quote, .contact-info, .contact-form"
);
revealTargets.forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealTargets.forEach((el) => observer.observe(el));


// Contact form

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

// غيّر الرابط ده بالرابط اللي هيديهولك Google Apps Script بعد النشر (Deploy)
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzIp7AkJNIiDkJve-4SOKrImgU3Sd5Ouvu7xDqJcR6827LtVJahQoOgOijd3x07D1mX/exec";

contactForm.addEventListener("submit", async (e) => {

  e.preventDefault();


  if (!contactForm.checkValidity()) {

    contactForm.reportValidity();

    return;
  }

  const submitBtn = contactForm.querySelector("button[type='submit']");
  submitBtn.disabled = true;
  formStatus.textContent = "Sending...";

  const data = {
    name: contactForm.name.value,
    email: contactForm.email.value,
    message: contactForm.message.value,
    date: new Date().toISOString()
  };

  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors", // ضروري مع Google Apps Script من المتصفح مباشرة
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    formStatus.textContent = "Thanks — we'll get back to you shortly.";
    contactForm.reset();
  } catch (err) {
    formStatus.textContent = "Something went wrong. Please try again.";
    console.error(err);
  } finally {
    submitBtn.disabled = false;
  }
});


// Footer year

document.getElementById("year").textContent = new Date().getFullYear();