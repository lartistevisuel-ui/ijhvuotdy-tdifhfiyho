// ==========================
// MENU ACTIF
// ==========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});


// ==========================
// APPARITION DES CARTES
// ==========================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.classList.add("hidden");
    observer.observe(card);
});


// ==========================
// LOGOS QUI SUIVENT LA SOURIS
// ==========================

document.addEventListener("mousemove", (e) => {

    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    document.querySelectorAll(".icon").forEach((icon, index) => {

        const speed = (index + 1) * 0.3;

        icon.style.marginLeft = `${x * speed}px`;
        icon.style.marginTop = `${y * speed}px`;

    });

});


// ==========================
// HERO 3D
// ==========================

const hero = document.querySelector(".hero-content");

hero.addEventListener("mousemove", (e) => {

    const rect = hero.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 12;
    const rotateX = ((0.5 - y / rect.height)) * 12;

    hero.style.transform =
        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

});

hero.addEventListener("mouseleave", () => {

    hero.style.transform =
        `perspective(1000px) rotateX(0deg) rotateY(0deg)`;

});


// ==========================
// CARTES 3D
// ==========================

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 18;
        const rotateX = ((0.5 - y / rect.height)) * 18;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            `perspective(1000px) rotateX(0deg) rotateY(0deg)`;

    });

});