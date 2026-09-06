document.addEventListener("DOMContentLoaded", function () {
    const card = document.getElementById("privacy-card");
    const content = document.getElementById("privacy-info");

    // research generated using claude ai //

    content.innerHTML = 
    `A privacy policy tells visitors what data is collected, why, and how it's used, per NZ's Privacy Act 2020 (13 IPPs: lawful collection, direct collection, disclosure of purpose, fair collection, secure storage, access/correction rights, accuracy, limited retention/use/disclosure, restricted identifiers). 
    Project 1 issue: the form saves name/address/gender to Supabase, and the WebAPI page shows every submission publicly with no login. 
    Plan: add Supabase RLS (insert-only), a consent notice, and mask public fields.`;
    
    content.style.color =
    "#000";

    card.addEventListener("click", function () {
        card.classList.toggle("is-flipped");
    });
})