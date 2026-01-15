// ===============================
// Gallery Lightbox
// ===============================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementsByClassName("close")[0];

document.querySelectorAll(".gallery-item img").forEach(img => {
    img.addEventListener("click", () => {
        lightbox.style.display = "block";
        lightboxImg.src = img.src;
    });
});

closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }
});

// ===============================
// Testimonial Carousel
// ===============================
let testimonialIndex = 0;
const testimonials = document.querySelectorAll(".testimonial");
function showTestimonials() {
    testimonials.forEach((t, i) => {
        t.style.display = (i === testimonialIndex) ? "block" : "none";
    });
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
}
if (testimonials.length > 0) {
    showTestimonials();
    setInterval(showTestimonials, 4000); // Change testimonial every 4s
}

// ===============================
// Smooth Scroll for Anchor Links
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// ===============================
// Navbar Active Link Highlight
// ===============================
const navLinks = document.querySelectorAll(".nav-links li a");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});
