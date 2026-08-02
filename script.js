// Animation d'apparition des cartes de compétences (fade/show Bootstrap)
const skillCards = document.querySelectorAll(".skills-container .card.fade");

const skillsObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add("show"), i * 100);
                skillsObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.2 }
);

skillCards.forEach((card) => skillsObserver.observe(card));

// Formulaire de contact
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        let message = contactForm.querySelector(".form-message");
        if (!message) {
            message = document.createElement("p");
            message.className = "form-message";
            contactForm.appendChild(message);
        }

        const submitButton = contactForm.querySelector("button[type='submit']");
        submitButton.disabled = true;
        message.textContent = "Envoi en cours...";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: { Accept: "application/json" },
            });

            if (response.ok) {
                message.textContent = "Merci ! Votre message a bien été envoyé. Je vous répondrai rapidement.";
                contactForm.reset();
            } else {
                message.textContent = "Oups, l'envoi a échoué. Réessayez ou écrivez-moi directement par email.";
            }
        } catch {
            message.textContent = "Oups, l'envoi a échoué. Réessayez ou écrivez-moi directement par email.";
        }

        submitButton.disabled = false;
    });
}

// Surbrillance du lien de navigation actif selon la section visible
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");

const highlightNav = () => {
    let current = sections[0]?.id;

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            current = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
};

window.addEventListener("scroll", highlightNav);
window.addEventListener("load", highlightNav);

// Bouton retour en haut
const backToTop = document.getElementById("backToTop");

if (backToTop) {
    const toggleBackToTop = () => {
        backToTop.classList.toggle("show", window.scrollY > 400);
    };

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", toggleBackToTop);
    window.addEventListener("load", toggleBackToTop);
}
