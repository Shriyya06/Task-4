// Dark mode toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;
darkModeToggle.addEventListener('click', () => {
	body.classList.toggle('dark-mode');
	localStorage.setItem('darkMode', body.classList.contains('dark-mode'));
});
if (localStorage.getItem('darkMode') === 'true') {
	body.classList.add('dark-mode');
}

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
	navLinks.classList.toggle('active');
});

// Smooth scroll for nav links
document.querySelectorAll('.nav-links a').forEach(link => {
	link.addEventListener('click', function(e) {
		const targetId = this.getAttribute('href');
		if (targetId.startsWith('#')) {
			e.preventDefault();
			document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
			navLinks.classList.remove('active');
		}
	});
});

// Sticky navbar shadow on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
	if (window.scrollY > 40) {
		navbar.style.boxShadow = '0 2px 16px rgba(106,130,251,0.15)';
	} else {
		navbar.style.boxShadow = '0 2px 16px rgba(0,0,0,0.07)';
	}
});

// Scroll progress bar
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
	const scrollTop = window.scrollY;
	const docHeight = document.documentElement.scrollHeight - window.innerHeight;
	const progress = (scrollTop / docHeight) * 100;
	scrollProgress.style.width = progress + '%';
});

// Typing animation in hero section
const typingElement = document.getElementById('typing');
const roles = ['Full Stack Developer', 'UI/UX Designer', 'Web Enthusiast'];
let typingIndex = 0, charIndex = 0, isDeleting = false;
function typeRole() {
	const currentRole = roles[typingIndex % roles.length];
	if (!isDeleting) {
		typingElement.textContent = currentRole.slice(0, charIndex++);
		if (charIndex > currentRole.length) {
			isDeleting = true;
			setTimeout(typeRole, 1200);
		} else {
			setTimeout(typeRole, 120);
		}
	} else {
		typingElement.textContent = currentRole.slice(0, --charIndex);
		if (charIndex === 0) {
			isDeleting = false;
			typingIndex++;
			setTimeout(typeRole, 400);
		} else {
			setTimeout(typeRole, 60);
		}
	}
}
typeRole();

// Scroll reveal animations
function revealOnScroll() {
	document.querySelectorAll('.glass-section, .skill-card, .project-card, .timeline-item').forEach(el => {
		const rect = el.getBoundingClientRect();
		if (rect.top < window.innerHeight - 60) {
			el.classList.add('fade-in', 'visible');
		}
	});
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', revealOnScroll);

// Contact form handler
document.getElementById('contactForm').addEventListener('submit', function(e) {
	e.preventDefault();
	alert('Thank you for reaching out! I will get back to you soon.');
	this.reset();
});
