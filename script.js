const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

// Mobile navigation
menuButton.addEventListener("click", () => {
const isOpen = navigation.classList.toggle("open");
menuButton.setAttribute("aria-expanded", isOpen);
menuButton.textContent = isOpen ? "×" : "☰";
});

// Close the mobile menu after selecting a link
navigation.querySelectorAll("a").forEach(link => {
link.addEventListener("click", () => {
navigation.classList.remove("open");
menuButton.setAttribute("aria-expanded", "false");
menuButton.textContent = "☰";
});
});

// Automatically update the copyright year
document.getElementById("year").textContent =
new Date().getFullYear();

// Contact form: prepares an email for the visitor
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
event.preventDefault();

const formData = new FormData(contactForm);

const name = formData.get("name");
const email = formData.get("email");
const topic = formData.get("topic");
const message = formData.get("message");

const subject = encodeURIComponent(
"Lumi Africa Trust enquiry: " + topic
);

const body = encodeURIComponent(
"Name: " + name +
"\nEmail: " + email +
"\nTopic: " + topic +
"\n\nMessage:\n" + message
);

document.getElementById("formStatus").textContent =
"Opening your email application...";

window.location.href =
"mailto:Koumandaperinne@gmail.com?subject=" +
subject + "&body=" + body;
});
