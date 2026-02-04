// Navbar: add/remove class when scrolling
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Testimonials data (complete)
const testimonials = [
    {
        text: "Grâce à AgriEdu+, j'ai doublé ma production de maïs tout en préservant mes sols.",
        name: "Kouassi Mensah",
        role: "Agriculteur - Lokossa",
        avatar: "K"
    },
    {
        text: "Les vidéos pratiques m'ont aidée à améliorer l'irrigation et réduire les pertes.",
        name: "Fatoumata A.",
        role: "Agricultrice - Abomey",
        avatar: "F"
    },
    {
        text: "Le contenu est clair et adapté à nos réalités locales.",
        name: "Seydou K.",
        role: "Exploitant - Parakou",
        avatar: "S"
    }
];

function showTestimonial(index) {
    const t = testimonials[index];
    const textEl = document.getElementById('testimonialText');
    const avatarEl = document.getElementById('testimonialAvatar');
    const nameEl = document.getElementById('testimonialName');
    const roleEl = document.getElementById('testimonialRole');

    if (textEl) textEl.textContent = t.text;
    if (avatarEl) avatarEl.textContent = t.avatar;
    if (nameEl) nameEl.textContent = t.name;
    if (roleEl) roleEl.textContent = t.role;

    document.querySelectorAll('.dot').forEach((d, idx) => {
        d.classList.toggle('active', idx === index);
    });
}

// Initialize first testimonial and add form handling
document.addEventListener('DOMContentLoaded', function() {
    showTestimonial(0);

    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // Basic feedback (replace with real integration later)
            alert('Merci ! Votre message a été envoyé.');
            form.reset();
        });
    }
});

// Optional: rotate testimonials every 8s
let currentTestimonial = 0;
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}, 8000);
