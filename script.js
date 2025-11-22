// NAVBAR perubahan saat scroll
window.addEventListener("scroll", () => {
    const nav = document.getElementById("navbar");
    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
});

// FADE-IN ANIMATION
const fades = document.querySelectorAll(".fade");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
});
fades.forEach(f => observer.observe(f));

// LIGHTBOX POPUP
const popupImages = document.querySelectorAll(".pop");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

popupImages.forEach(img => {
    img.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
    });
});

lightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
});
