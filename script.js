
// LEWII. WEBSITE

console.log("Welcome to LEWII. — Keep creating.");

// Reveal sections when they enter the screen

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(
    ".section, .quote-section"
).forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});

// Subtle mouse glow

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (event) => {

    glow.style.left = event.clientX + "px";
    glow.style.top = event.clientY + "px";

});
