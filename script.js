const translations = {
  pl: {
    home: "Strona główna",
    offers: "Oferty",
    styles: "Style domów",
    about: "O nas",
    contact: "Kontakt",
    welcomeTitle: "Witamy w SmartEstate",
    welcomeText: "Pomagamy znaleźć idealny dom w nowoczesnym stylu, ekologicznej przestrzeni lub luksusowej willi.",
    whyUs: "Dlaczego my?",
    whyText: "Ponad 10 lat doświadczenia w sprzedaży i wynajmie nieruchomości na rynku europejskim."
  },
  en: {
    home: "Home",
    offers: "Offers",
    styles: "House Styles",
    about: "About",
    contact: "Contact",
    welcomeTitle: "Welcome to SmartEstate",
    welcomeText: "We help you find the perfect home in modern, eco-friendly or luxury styles.",
    whyUs: "Why choose us?",
    whyText: "Over 10 years of experience in real estate sales and rentals across Europe."
  }
};

const langButtons = document.querySelectorAll(".lang-btn");
const elements = document.querySelectorAll("[data-lang]");

function setLanguage(lang) {
  elements.forEach(el => {
    const key = el.getAttribute("data-lang");
    el.textContent = translations[lang][key];
  });
  localStorage.setItem("language", lang);
}

langButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const selectedLang = btn.getAttribute("data-lang-set");
    setLanguage(selectedLang);
  });
});

const savedLang = localStorage.getItem("language") || "pl";
setLanguage(savedLang);
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let valid = true;
    formMessage.textContent = "";

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const topic = document.getElementById("topic");
    const message = document.getElementById("message");

    if (name.value.length < 3) {
      valid = false;
      formMessage.textContent = "Imię i nazwisko musi mieć co najmniej 3 znaki.";
    } else if (!email.checkValidity()) {
      valid = false;
      formMessage.textContent = "Podaj poprawny adres e-mail.";
    } else if (topic.value === "") {
      valid = false;
      formMessage.textContent = "Wybierz temat wiadomości.";
    } else if (message.value.length < 10) {
      valid = false;
      formMessage.textContent = "Wiadomość musi mieć co najmniej 10 znaków.";
    }

    if (valid) {
      formMessage.style.color = "green";
      formMessage.textContent = "Formularz został poprawnie wysłany (symulacja).";
      form.reset();
    } else {
      formMessage.style.color = "red";
    }
  });
}