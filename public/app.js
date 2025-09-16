const API = "/api/recipes";

async function loadRecipes() {
  const res = await fetch(API);
  const recipes = await res.json();
  document.getElementById("recipes").innerHTML = recipes
    .map(r => `<p><b>${r.title}</b> - ${r.cookTime || ""}</p>`)
    .join("");
}

document.getElementById("recipeForm").addEventListener("submit", async e => {
  e.preventDefault();
  const body = {
    title: document.getElementById("title").value,
    ingredients: document.getElementById("ingredients").value,
    instructions: document.getElementById("instructions").value,
    cookTime: document.getElementById("cookTime").value
  };
  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  e.target.reset();
  loadRecipes();
});

loadRecipes();
