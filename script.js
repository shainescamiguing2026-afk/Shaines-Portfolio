document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Logica pentru butonul "Start a conversation"
    const contactBtn = document.getElementById("contactBtn");
    if (contactBtn) {
        contactBtn.addEventListener("click", () => {
            // Acțiune mock: deschide clientul de mail sau face scroll la o secțiune viitoare de contact
            alert("Conversația a fost inițiată! (Aici poți integra o fereastră de chat sau un formular)");
            
            // Exemplu de scroll nativ către secțiunea de contact dacă va exista:
            // document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // 2. Efect vizual activ pe link-urile din meniu la click
    const navLinks = document.querySelectorAll(".nav-links a");
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            navLinks.forEach(l => l.classList.remove("active"));
            e.target.classList.add("active");
        });
    });

    // 3. Confirmare discretă în consolă la descărcarea CV-ului
    const downloadBtn = document.getElementById("downloadTopBtn");
    if (downloadBtn) {
        downloadBtn.addEventListener("click", () => {
            console.log("Descărcarea CV-ului a pornit cu succes.");
        });
    }
});