


const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("is-open");
});

// Close the mobile menu whenever a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
  });
});



const typedLineEl = document.getElementById("typedLine");

const linesToType = [
  "console.log(\"Ready to build something great!\");"
];

let lineIndex = 0;
let charIndex = 0;

function typeNextCharacter() {
  // Stop if we've already typed every line
  if (lineIndex >= linesToType.length) return;

  const currentLine = linesToType[lineIndex];

  if (charIndex < currentLine.length) {
    typedLineEl.textContent += currentLine.charAt(charIndex);
    charIndex++;
    setTimeout(typeNextCharacter, 45); // typing speed in ms
  } else {
    lineIndex++;
    charIndex = 0;
  }
}


window.addEventListener("DOMContentLoaded", () => {
  setTimeout(typeNextCharacter, 600); // small delay before typing starts
});



// Add the "reveal" class to every section so CSS can animate them
const sectionsToReveal = document.querySelectorAll(".section, .hero-inner");
sectionsToReveal.forEach((section) => section.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        // Once revealed, we don't need to watch it anymore
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 } 
);

sectionsToReveal.forEach((section) => observer.observe(section));



const copyEmailBtn = document.getElementById("copyEmailBtn");
const emailAddress = "kaviyaishu1906@gmail.com";

copyEmailBtn.addEventListener("click", () => {
  navigator.clipboard
    .writeText(emailAddress)
    .then(() => {
      const originalText = copyEmailBtn.textContent;
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => {
        copyEmailBtn.textContent = originalText;
      }, 1800);
    })
    .catch(() => {
      // Fallback in case the clipboard API isn't available
      alert("Email: " + emailAddress);
    });
});



const backToTopBtn = document.getElementById("backToTop");

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});



document.getElementById("year").textContent = new Date().getFullYear();
