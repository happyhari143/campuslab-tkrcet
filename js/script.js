[12:05 AM, 12/10/2026] Harikrishna 💞: <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CampusLab | TKRCET</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

<header class="navbar">
    <div class="logo">
        <span class="logo-icon">⚡</span>
        <div>
            <h2>CampusLab</h2>
            <small>TKR COLLEGE OF ENGINEERING</small>
        </div>
    </div>

    <nav>
        <a href="#home">Home</a>
        <a href="#labs">Laboratories</a>
        <a href="#experiments">Experiments</a>
        <a href="#about">About</a>
    </nav>

    <a href="#labs" class="nav-btn">Explore Labs</a>
</header>

<main>
<section class="hero" id="home">
    <div class="hero-conten…
[12:39 AM, 12/10/2026] Harikrishna 💞: const searchInput = document.getElementById("searchInput");
const labCards = document.querySelectorAll(".lab-card");
const filterButtons = document.querySelectorAll(".filter");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

function filterLabs() {
    const searchText = searchInput.value.toLowerCase();
    let visibleCount = 0;

    labCards.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch =
            name.includes(searchText) ||
            description.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    noResults.hidden = visibleCount !== 0;
}

// Search functionality
searchInput.addEventListener("input", filterLabs);

// Category filtering
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");
        selectedCategory = button.dataset.filter;

        filterLabs();
    });
});

console.log("CampusLab TKRCET loaded successfully!");
