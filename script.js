// Welcome Message

window.addEventListener("load", function () {
    console.log("Welcome to Cleanova!");
});


// Smooth Button Actions

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", function () {

        if (button.textContent.includes("Quote")) {
            document
                .getElementById("contact")
                .scrollIntoView({
                    behavior: "smooth"
                });
        }

        if (button.textContent.includes("Products")) {
            document
                .getElementById("products")
                .scrollIntoView({
                    behavior: "smooth"
                });
        }
    });
});


// Product Card Hover Effect

const products = document.querySelectorAll("#products article");

products.forEach(product => {

    product.addEventListener("mouseenter", () => {

        product.style.transform = "translateY(-10px)";
    });

    product.addEventListener("mouseleave", () => {

        product.style.transform = "translateY(0)";
    });

});


// Contact Form Submission

const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    alert(
        "Thank you for contacting Cleanova. We will get back to you shortly."
    );

    form.reset();

});


// Dynamic Year in Footer

const footer = document.querySelector("footer p:last-child");

if (footer) {

    footer.innerHTML =
        `&copy; ${new Date().getFullYear()} Cleanova Nigeria. All Rights Reserved.`;

}


// Navigation Link Highlight

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {

            item.style.color = "white";

        });

        link.style.color = "gold";

    });

});


// Scroll Animation

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight - 100) {

            section.style.opacity = "1";
            section.style.transform = "translateY(0)";

        }

    });

});
