document.addEventListener("DOMContentLoaded", function () {
    const card = document.getElementById("security-card");
    const content = document.getElementById("security-info");

    // research generated using claude ai //

    content.innerHTML = 
    `XSS (sanitise input), SQL injection (parameterised queries), CSRF (tokens), phishing (education/MFA), DDoS (CDN/WAF). 
    Project 1 threat: the WebAPI page inserts form data via innerHTML with no sanitisation — a real stored-XSS risk, plus the exposed Supabase key relies only on client-side validation. 
    Plan: sanitise output before rendering, add Supabase RLS, add server-side validation.`;

    content.style.color =
    "#000";
    
    card.addEventListener("click", function () {
        card.classList.toggle("is-flipped");
    });
})