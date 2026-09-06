document.addEventListener("DOMContentLoaded", function () {
    const card = document.getElementById("performance-card");
    const content = document.getElementById("performance-info");

    // research generated using claude ai //

    content.innerHTML = 
    `Reduce load time via image compression, minified CSS/JS, CDN use, lazy-loading, fewer requests. 
    Maintain by updating libraries, fixing links, backing up data, reviewing security, cross-browser testing. 
    Project 1: heaviest files are web-hosting.jpg (~212KB) and copyright.jpg (~148KB).`;

    content.style.color =
    "#000";
    
    card.addEventListener("click", function () {
        card.classList.toggle("is-flipped");
    });
})