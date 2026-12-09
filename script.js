
// MENU MOBILE
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// FERMETURE DU MENU APRES UN CLIC
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// ENGAGEMENTS


const engagements = [
    {
        titre: "CFPT Technical Community",
        description: `Créer une communauté entre les filières et les promotions pour favoriser l'entraide, le partage de connaissances et les séances de révision.`
    },
    {
        titre: "Bibliothèque numérique technique",
        description: `Mettre à disposition des ressources pédagogiques autorisées : cours, exercices corrigés, livres, schémas, notices, tutoriels et documents techniques classés par filière.`
    },
    {
        titre: "Initiation aux logiciels professionnels",
        description: `Organiser des ateliers d'initiation ou de perfectionnement selon les besoins : AutoCAD, SolidWorks, Proteus, TIA Portal, MATLAB, CATIA, Arduino et Excel.`
    },
    {
        titre: "Club d'innovation et de robotique",
        description: `Encourager les équipes étudiantes à concevoir des prototypes, des systèmes automatisés, des robots et des projets techniques adaptés aux moyens disponibles.`
    },
    {
        titre: "Forum des entreprises et des métiers",
        description: `Favoriser les échanges avec des entreprises, techniciens, ingénieurs et anciens étudiants, et organiser des visites d'entreprises.`
    },
    {
        titre: "Plateforme des stages et de l'emploi",
        description: `Partager des offres vérifiées de stages, d'emplois et de formations, proposer des ateliers CV et lettres de motivation, ainsi qu'une préparation aux entretiens.`
    },
    {
        titre: "CFPT Technology Day",
        description: `Organiser une journée de présentation des réalisations étudiantes : installations, prototypes, machines, projets électroniques, applications et systèmes automatisés.`
    },
    {
        titre: "Accès encadré au matériel pédagogique",
        description: `Étudier avec l'administration la possibilité de faciliter l'accès encadré à certains outils et matériels pédagogiques, selon leur disponibilité, avec un registre et des règles de sécurité.`
    },
    {
        titre: "Initiation à l'entrepreneuriat technique",
        description: `Proposer des ateliers et échanges sur la création d'une activité technique, l'établissement de devis, la gestion d'un budget et la préparation d'un projet entrepreneurial.`
    },
    {
        titre: "Solidarité et réussite estudiantine",
        description: `Développer le tutorat entre étudiants, les groupes de révision, les actions de solidarité, les activités sportives et culturelles, ainsi que la valorisation des réussites.`
    }
];

const engagementGrid = document.getElementById("engagement-grid");

if (engagementGrid) {
    engagementGrid.innerHTML = engagements.map((item, index) => `
        <article class="engagement-card reveal">
            <span class="engagement-number">
                ${String(index + 1).padStart(2, "0")}
            </span>
            <h3>${item.titre}</h3>
            <p>${item.description}</p>
        </article>
    `).join("");
}

// ANIMATIONS AU DEFILEMENT

const revealElements = document.querySelectorAll(
    ".section-heading, .vision-card, .project-card, .engagement-card, .presentation-card"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// COMPTEUR DU SCRUTIN

const electionDate = new Date("2026-12-21T00:00:00+00:00").getTime();

function updateCountdown() {

    const now = Date.now();
    const difference = electionDate - now;

    if (difference <= 0) {
        document.getElementById("countdown").innerHTML =
            "<p>La date du scrutin est arrivée.</p>";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );
    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );
    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);
