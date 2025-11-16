// Validation du formulaire de contact
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const prenom = document.getElementById("prenom").value.trim();
    const nom = document.getElementById("nom").value.trim();
    const sujet = document.getElementById("sujet").value.trim();
    const message = document.getElementById("message").value.trim();
    const formMessage = document.getElementById("formMessage");

    if (prenom && nom && sujet && message) {
        formMessage.textContent = "Merci " + prenom + "! Votre message a été envoyé avec succès.";
        formMessage.style.color = "green";
        this.reset();
    } else {
        formMessage.textContent = "Veuillez remplir tous les champs.";
        formMessage.style.color = "red";
    }
});

// Effet de survol sur les cartes projets
const cards = document.querySelectorAll(".card");
cards.forEach(card => {
    card.addEventListener("mouseover", () => {
        card.style.transform = "scale(1.05)";
        card.style.transition = "0.3s";
    });
    card.addEventListener("mouseout", () => {
        card.style.transform = "scale(1)";
    });
});
