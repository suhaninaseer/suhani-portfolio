const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

// Mobile menu
menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-times");
});

// Close menu when clicking a link
document.querySelectorAll(".menu a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");

        const icon = menuBtn.querySelector("i");
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-times");
    });
});

// Dynamic copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Scroll reveal animation
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(
    ".skill-card, .project-card, .timeline-card, .internship-card"
).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});
