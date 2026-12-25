// ===== 1. MY PORTFOLIO STORE DATA =====
// To add a new website or React app later, just copy one {...} block and paste it below!
const projects = [
  {
    title: "SkyCast Weather App",
    category: "app",
    tag: "Web App (Built with React, TailwindCSS & OpenWeather API)",
    description:  "A responsive weather web application and dashboard UI with live Open-Meteo forecasts, an auto-rotating metric carousel, compact hourly cards, and a live map with radar controls.",
    image: "images/skycast-app.png",
    url: "https://skycast-universal.vercel.app/"
  },
  {
    title: "C-TECH Solutions Portfolio Store",
    category: "web",
    tag: "Website (Built with HTML, CSS & JavaScript)",
    description: "A one-page portfolio store with smooth navigation, dynamic project cards, and Formspree integration.",
    image: "images/ctech-portfolio.png",
    url: "https://ctech-portfolio.vercel.app/"
  },
  {
    title: "Charlito Hub Portfolio Website",
    category: "web",
    tag: "Website (Built with HTML & CSS)",
    description: "A simple portfolio website built with HTML & CSS only and used for showcasing my web applications, interactive dashboards, and UI projects.",
    image: "images/my-first-portfolio-project.png",
    url: "https://charlito-hub.vercel.app/"
  },
  {
    title: "C-TECH Task Manager",
    category: "app",
    tag: "Web App",
    description: "A clean dashboard for organizing daily tasks, priorities, and deadlines.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    url: "https://example.com" // Replace with your live Vercel link!
  },
  {
    title: "Modern Agency Landing Page",
    category: "web",
    tag: "Website",
    description: "A fast, mobile-first business website featuring smooth transitions and clean UI.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    url: "https://example.com" // Replace with your live Vercel link!
  },
  {
    title: "E-Commerce Storefront UI",
    category: "app",
    tag: "Dashboard / UI",
    description: "An interactive product storefront layout built to showcase items and shopping flows.",
    image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&w=800&q=80",
    url: "https://example.com" // Replace with your live Vercel link!
  }
];

// ===== 2. RENDER PROJECT CARDS DYNAMICALLY =====
const portfolioGrid = document.getElementById("portfolioGrid");

function displayProjects(filter = "all") {
  portfolioGrid.innerHTML = ""; // Clear existing cards

  const filtered = filter === "all"
    ? projects
    : projects.filter(project => project.category === filter);

  filtered.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card";

    card.innerHTML = `
      <div class="project-image-wrap">
        <img src="${project.image}" alt="${project.title}" loading="lazy" />
      </div>
      <div class="project-body">
        <span class="project-tag">${project.tag}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="project-link">
          <span>Visit Live Site</span>
          <span>↗</span>
        </a>
      </div>
    `;

    portfolioGrid.appendChild(card);
  });
}

// Show all projects when the page first loads
displayProjects("all");

// ===== 3. FILTER BUTTON LOGIC =====
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    displayProjects(btn.dataset.filter);
  });
});

// ===== 4. MOBILE MENU TOGGLE =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ===== 5. SCROLL EFFECTS (Active Nav, Back-to-Top, Reveal Animations) =====
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");
const backToTop = document.getElementById("backToTop");
const reveals = document.querySelectorAll(".reveal");
const welcomeScreen = document.getElementById("welcomeScreen");

window.addEventListener("load", () => {
  window.setTimeout(() => {
    welcomeScreen.classList.add("hidden");
    welcomeScreen.setAttribute("aria-hidden", "true");
  }, 3000);
});

const updateScrollEffects = () => {
  const scrollY = window.scrollY;

  // Highlight current section in navbar
  sections.forEach(section => {
    const top = section.offsetTop - 150;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollY >= top && scrollY < top + height) {
      navItems.forEach(a => a.classList.remove("active"));
      const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });

  // Show/hide Back-to-Top button
  if (scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }

  // Reveal sections smoothly on scroll
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", updateScrollEffects);
updateScrollEffects();

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== 6. CONTACT FORM MESSAGE (FORMSPREE) =====
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault(); // Stops the browser from leaving your page

  // Show loading state so the user knows it's sending
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  formStatus.textContent = "";

  const formData = new FormData(contactForm);

  try {
    const response = await fetch(contactForm.action, {
      method: contactForm.method,
      body: formData,
      headers: {
        Accept: "application/json"
      }
    });

    if (response.ok) {
      formStatus.style.color = "#0ea5e9";
      formStatus.textContent = "Thanks for reaching out! Your message has been sent.";
      contactForm.reset();
    } else {
      const data = await response.json();
      formStatus.style.color = "#ef4444";
      formStatus.textContent = data.errors
        ? data.errors.map(err => err.message).join(", ")
        : "Oops! There was a problem sending your message.";
    }
  } catch (error) {
    formStatus.style.color = "#ef4444";
    formStatus.textContent = "Network error. Please check your connection and try again.";
  } finally {
    // Re-enable the button when finished
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Message";
  }
});

// Automatically set current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();