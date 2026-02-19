function showRecipe(meal) {
    header.classList.add("hide");
    renderRecipeScreen(meal);
}

const recipesContainer = document.getElementById("recipes");
const favoritesContainer = document.getElementById("favorites");
const searchInput = document.getElementById("search");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// ================= CARGAR RECETAS POPULARES =================

async function loadMexican() {
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?a=Mexican");
    const data = await res.json();
    displayRecipes(data.meals.slice(0, 12));
    document.getElementById("loader").style.display = "none";

}

async function displayRecipes(meals) {
    recipesContainer.innerHTML = "";

    for (let meal of meals) {

        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`);
        const data = await res.json();
        const fullMeal = data.meals[0];

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${fullMeal.strMealThumb}">
            <h3>${fullMeal.strMeal}</h3>
            <div style="padding:15px;">
            <button 
            onclick="event.stopPropagation(); saveFavorite('${fullMeal.idMeal}')"
            style="color:${favorites.includes(fullMeal.idMeal) ? 'red' : '#999'}">
            ❤
            </button>
            <div>${createStars(fullMeal.idMeal)}</div>
            </div>
        `;

        card.onclick = () => showRecipe(fullMeal);

        recipesContainer.appendChild(card);
    }
}

// ================= FAVORITOS =================

function saveFavorite(id) {
    if (!favorites.includes(id)) {
        favorites.push(id);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        showIsland("❤️ Guardado en favoritos");
        loadFavorites();
    }
}

function showIsland(text){
    const island = document.getElementById("island");
    island.textContent = text;
    island.classList.add("show");

    setTimeout(() => {
        island.classList.remove("show");
    }, 2000);
}


async function loadFavorites() {
    favoritesContainer.innerHTML = "";

    for (let id of favorites) {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        const data = await res.json();
        const meal = data.meals[0];

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${meal.strMealThumb}">
            <h3>${meal.strMeal}</h3>
        `;

        card.onclick = () => showRecipe(meal);

        favoritesContainer.appendChild(card);
    }
}

// ================= RATING =================

function createStars(id) {
    let savedRating = localStorage.getItem("rating_" + id) || 0;
    let starsHTML = "";

    for (let i = 1; i <= 5; i++) {
        starsHTML += `
            <span 
                onclick="setRating('${id}', ${i})"
                style="cursor:pointer;font-size:18px;color:${i <= savedRating ? '#ffb400' : '#ccc'};">
                ★
            </span>
        `;
    }

    return starsHTML;
}

function setRating(id, rating) {
    localStorage.setItem("rating_" + id, rating);
    loadMexican();
    document.getElementById("loader").style.display = "block";

}


// ================= MODAL =================

function showRecipe(meal) {
    header.classList.add("hide");
    renderRecipeScreen(meal);
}


    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            ingredientsList += `<li>${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}</li>`;
        }
    }

    const modal = document.getElementById("recipeModal");
    const modalBody = document.getElementById("modalBody");

    modalBody.innerHTML = `
        <h2>${meal.strMeal}</h2>
        <img src="${meal.strMealThumb}">
        <h3>Ingredientes</h3>
        <ul>${ingredientsList}</ul>
        <h3>Preparación</h3>
        <p>${meal.strInstructions}</p>
    `;

    modal.style.display = "flex";
    header.style.display = "none";



function closeModal(){
    document.getElementById("recipeModal").style.display = "none";
    header.style.display = "block";
    header.style.transform = "translateY(0)";

}


// ================= LOGIN =================

function toggleLogin(){
    document.getElementById("loginModal").style.display = "flex";
}

function closeLogin(){
    document.getElementById("loginModal").style.display = "none";
}

function login(){
    const user = document.getElementById("username").value;
    if(user){
        localStorage.setItem("user", user);
        alert("Bienvenido " + user);
        closeLogin();
    }
}

// ================= BUSCADOR =================

searchInput.addEventListener("input", async () => {
    const value = searchInput.value;

    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${value}`);
    const data = await res.json();

    if (data.meals) {
        const mexicanMeals = data.meals.filter(meal => meal.strArea === "Mexican");
        displayRecipes(mexicanMeals);
    }
});
function renderHome() {
    app.innerHTML = `
        <section class="popular">
            <h2>🏆 Recetas Más Populares de México</h2>
            <div id="recipes" class="recipes"></div>
        </section>
    `;

    // Ahora sí obtenemos el contenedor
    loadMexican();
}

// ================= INIT =================

async function loadMexican() {

    const recipesContainer = document.getElementById("recipes");

    if (!recipesContainer) return;

    const res = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?a=Mexican");
    const data = await res.json();

    recipesContainer.innerHTML = "";

    for (let meal of data.meals.slice(0, 12)) {

        const detailRes = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`);
        const detailData = await detailRes.json();
        const fullMeal = detailData.meals[0];

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${fullMeal.strMealThumb}">
            <h3>${fullMeal.strMeal}</h3>
        `;

        card.onclick = () => showRecipe(fullMeal);

        recipesContainer.appendChild(card);
    }
}

loadFavorites();
// ================= MENU DINÁMICO =================

// ================= MENU NIVEL 12 =================

const header = document.querySelector("header");
let lastScroll = 0;

window.addEventListener("scroll", () => {

    let currentScroll = window.pageYOffset;

    // Glass effect cuando baja un poco
    if (currentScroll > 30) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

    // Ocultar cuando baja
    if (currentScroll > lastScroll && currentScroll > 100) {
        header.classList.add("hide");
    } 
    // Mostrar cuando sube
    else {
        header.classList.remove("hide");
    }

    lastScroll = currentScroll;
});

// Animación al aparecer
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

setTimeout(() => {
    document.querySelectorAll(".card").forEach(card => {
        observer.observe(card);
    });
}, 1000);
window.addEventListener("scroll", () => {
    document.querySelector(".popular").style.backgroundPositionY =
        window.pageYOffset * 0.3 + "px";
});
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js');
}
renderHome();
