let topMovies = [{id: 0, title: "The The Shawshank Redemption", year: 1994, price: 9.9,
    image_url: "https://www.filmsite.org/posters/shawshankredemption.jpg"},
{id: 1, title: "The Godfather", year: 1992, price: 19.9,
image_url: "https://media.timeout.com/images/105455970/750/562/image.jpg"},
{id: 2, title: "The Dark Knight", year: 2008, price: 29.9,
image_url: "https://upload.wikimedia.org/wikipedia/sco/8/8a/Dark_Knight.jpg"},
{id: 3, title: "Star Wars", year: 1977, price: 39.9,
image_url: "https://media.timeout.com/images/105456000/750/562/image.jpg"},
{id: 4, title: " Schindler\'s List", year: 1993, price: 49.9,
image_url: "https://upload.wikimedia.org/wikipedia/en/3/38/Schindler%27s_List_movie.jpg"},
];

let slideIndex = 0;

const nextSlide = () => {

    slideIndex < topMovies.length - 1 ? slideIndex++ : (slideIndex = 0);

document.getElementById("manual-slide-title").innerHTML = topMovies[slideIndex].title;
document.getElementById("manual-slide-year").innerHTML = topMovies[slideIndex].year;
document.getElementById("manual-slide-image").src = topMovies[slideIndex].image_url;    
}

const previousSlide = () => {

    slideIndex > 0 ? slideIndex-- : (slideIndex = topMovies.length - 1);

document.getElementById("manual-slide-title").innerHTML = topMovies[slideIndex].title;
document.getElementById("manual-slide-year").innerHTML = topMovies[slideIndex].year;
document.getElementById("manual-slide-image").src = topMovies[slideIndex].image_url;        
}


// Make the slideshow functions available to the HTML onclick buttons
window.nextSlide = nextSlide;
window.previousSlide = previousSlide;


let autoSlideIndex = 0;

let autoSlideShow = () => {

if (autoSlideIndex < topMovies.length - 1) {
  autoSlideIndex++;
} else {
  autoSlideIndex = 0;
}

document.getElementById("auto-slide-title").innerHTML = topMovies[autoSlideIndex].title;
document.getElementById("auto-slide-year").innerHTML = topMovies[autoSlideIndex].year;
document.getElementById("auto-slide-image").src = topMovies[autoSlideIndex].image_url;

setTimeout(autoSlideShow, 2000);
}


window.addEventListener("DOMContentLoaded", function () {

const demo1Content = document.getElementById("demo1Content");
const slideshowContainer = document.getElementById("slideshowContainer");
const colorSelect = document.getElementById("background");
const sizeSelect = document.getElementById("size");

if (colorSelect && slideshowContainer) {
colorSelect.addEventListener("change", function () {
    slideshowContainer.style.backgroundColor = this.value;
});
}

if (sizeSelect && demo1Content) {
sizeSelect.addEventListener("change", function () {
    demo1Content.style.fontSize = this.value;
});
}


const product = {
    id: 1,
    category: "Smartphone",
    name: "Apple iPhone 16",
    price: 1799,
    description: "A premium smartphone featuring a 6.7-inch OLED display, A18 processor, and advanced camera system.",
    inStock: true,
    stockQuantity: 25,
    image: "https://picsum.photos/600/400",
    reviews: [
        {
            user: "John Doe",
            rating: 5,
            date: "2026-01-01",
            comment: "Fantastic phone with an amazing camera!"
        },
        {
            user: "Jane Smith",
            rating: 4,
            date: "2026-02-02",
            comment: "Expensive, but fast and responsive."
        }]
};


const loadProduct = () => {
    document.getElementById("productCategory").textContent = product.category;
    document.getElementById("productName").textContent = product.name;
    document.getElementById("productPrice").textContent = "$" + product.price.toLocaleString();
    document.getElementById("productDescription").textContent = product.description;
    document.getElementById("productImage").src = product.image;
    document.getElementById("stockStatus").innerHTML = 
        product.inStock 
            ? '<span class="badge bg-success">In Stock</span>'
            : '<span class="badge bg-danger">Out of Stock</span>';
        document.getElementById("stockQuantity").textContent = product.stockQuantity;
}


const renderReviews = () => {
    const container = document.getElementById("reviewsContainer");
    container.innerHTML = "";
    product.reviews.forEach(review => {
        const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
        container.innerHTML += `
            <div class="card mb-3">
                <div class="card-body">
                    <div class="d-flex justify-content-between">
                        <h5>${review.user}</h5>
                        <small class="text-muted">${review.date}</small>
                    </div>
                    <div class="text-warning mb-2"> ${stars} </div>
                <p class="mb-0">${review.comment}</p>
                </div>
            </div>
        `;
    })
}


const reviewForm = document.getElementById("reviewForm");

if (reviewForm) {
reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = document.getElementById("reviewUser").value;
    const rating = parseInt(document.getElementById("reviewRating").value);
    const comment = document.getElementById("reviewComment").value;
    const newReview = {
        user,
        rating,
        comment,
        date: new Date().toISOString().split("T")[0]
    };
    product.reviews.unshift(newReview);
    renderReviews();
    e.target.reset();
    alert("Review added successfully!");
});
}


if (document.getElementById("productName")) {
loadProduct();
}

if (document.getElementById("reviewsContainer")) {
renderReviews();
}


function checkQuiz() {
    let score = 0;
    const answers = [
        "question1",
        "question2",
        "question3",
        "question4",
        "question5"
    ];
    answers.forEach(function(question) {
        const selected = document.querySelector(
            'input[name="' + question + '"]:checked'
        );

        if (selected && selected.value === "correct") {
            score++;
        }
    });

    document.getElementById("quizResult").textContent = 
        "You got " + score + " out of " + answers.length + "!";
}


window.checkQuiz = checkQuiz;


const supabase = window.supabase.createClient(
    'https://pehtexdtwhbzjervsysk.supabase.co/',
    'sb_publishable_8DTbnqNdPQlUCzmfARIW1g_r6sWGZba'
);


// SIGN UP
const signupForm = document.getElementById('signup-form');

if (signupForm) {
signupForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;

    // Hash password (simple demo hash)
    const password_hash = await sha256(password);

    const { data, error } = await supabase
        .from('userregistration')
        .insert([{ email, password_hash }]);

    if (error) {
        alert('Error: ' + error.message);
    } else {
        alert('Account created!');
    }
});
}


// SIGN IN
const signinForm = document.getElementById('signin-form');

if (signinForm) {
signinForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('signin-email').value;
    const password = document.getElementById('signin-password').value;

    const password_hash = await sha256(password);

    const { data, error } = await supabase
        .from('userregistration')
        .select('*')
        .eq('email', email)
        .eq('password_hash', password_hash)
        .single();

    if (error || !data) {
        alert('Invalid login');
    } else {
        alert('Logged in!');
    }
});
}


// Simple SHA-256 hashing
async function sha256(str) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}

});


autoSlideShow();