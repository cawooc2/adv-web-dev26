document.addEventListener("DOMContentLoaded", function () {
    const card = document.getElementById("seo-card");
    const content = document.getElementById("seo-info");

    // research generated using claude ai //

    content.innerHTML = 
    `Unique titles/meta descriptions, semantic HTML with alt text, fast/mobile-friendly pages, quality content, sitemap + backlinks. 
    Project 1: several pages are missing <title> tags and meta descriptions. 
    I've already fixed the invalid lang="eng" attribute to lang="en" on every page.`;

    content.style.color =
    "#000";
    
    card.addEventListener("click", function () {
        card.classList.toggle("is-flipped");
    });
})