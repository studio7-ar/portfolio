// The Crimson Estate — shared interactions

document.addEventListener("DOMContentLoaded", () => {
    // Update copyright year in the footer.
    document.querySelectorAll(".current-year").forEach((element) => {
        element.textContent = new Date().getFullYear();
    });

    // Mobile navigation toggle.
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".nav-links");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("is-open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
        });
    }

    // Reveal content as it enters the viewport.
    const revealItems = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, activeObserver) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    activeObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealItems.forEach((item) => observer.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    // Gentle tilt for framed cards on devices that support a mouse.
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (canHover.matches) {
        document.querySelectorAll(".framed-card").forEach((card) => {
            card.addEventListener("mousemove", (event) => {
                const bounds = card.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width;
                const y = (event.clientY - bounds.top) / bounds.height;
                const tiltY = (x - 0.5) * 5;
                const tiltX = (0.5 - y) * 5;
                card.style.setProperty("--tilt-x", `${tiltX}deg`);
                card.style.setProperty("--tilt-y", `${tiltY}deg`);
            });
            card.addEventListener("mouseleave", () => {
                card.style.setProperty("--tilt-x", "0deg");
                card.style.setProperty("--tilt-y", "0deg");
            });
        });
    }
});
