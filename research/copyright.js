document.addEventListener("DOMContentLoaded", function () {
    const card = document.getElementById("copyright-card");
    const content = document.getElementById("copyright-info");

    // research generated using claude ai //

    content.innerHTML = 
    `Copyright is automatic on creation under NZ's Copyright Act 1994, lasting life + 50 years. 
    CC types: BY (credit required), BY-SA (credit + share-alike), BY-ND (credit, no changes), BY-NC (credit, no commercial use). NZ has no general "fair use" — only narrow fair dealing exceptions (research, criticism/review, news reporting). 
    Project 1 issue: the slideshow hot-links a copyrighted movie poster from filmsite.org.
    Licence choice: CC BY-NC-ND — keeps me credited, blocks commercial reuse and edited copies.
    `;
    
    content.style.color =
    "#000";

    card.addEventListener("click", function () {
        card.classList.toggle("is-flipped");
    });
})