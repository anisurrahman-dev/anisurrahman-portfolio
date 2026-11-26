// Update footer year automatically
const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML = "© " + new Date().getFullYear() + " Anisur Rahman. All rights reserved.";
}