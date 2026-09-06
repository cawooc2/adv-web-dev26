document.addEventListener("DOMContentLoaded", function () {
    const card = document.getElementById("publishing-card");
    const content = document.getElementById("publishing-info");

    // research generated using claude ai //

    content.innerHTML = 
    `Key factors: uptime, cost, security (SSL/backups), scalability, support. 
    Choice: GitHub Pages — free, integrates with my existing repo, free HTTPS, pairs well since Supabase handles the dynamic backend.`;
    
    content.style.color =
    "#000";
    
    card.addEventListener("click", function () {
        card.classList.toggle("is-flipped");
    });
})