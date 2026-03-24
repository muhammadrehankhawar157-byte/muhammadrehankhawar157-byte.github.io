const typingText = "BS AI Student | Prompt Engineer | Exploring knowledge that benefits society";
const typingElement = document.querySelector("#typing-text");
let index = 0;
typingElement.textContent = "";
function type() 
{
    if (index < typingText.length) 
        {
        typingElement.textContent += typingText.charAt(index);
        index++;
        setTimeout(type, 50);
        }
}
window.addEventListener("load", type);
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) 
    {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({
            behavior: "smooth"
        });
    });
    });
window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav a");
    sections.forEach((section, i) => {
        const top = section.offsetTop - 100;
        const bottom = top + section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
            navLinks.forEach(link => link.classList.remove("active"));
            if (navLinks[i]) navLinks[i].classList.add("active");
        }
    });
});