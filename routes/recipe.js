const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const file = path.join(__dirname, "..", "data", "recipes.json");

// Read all recipes
router.get("/", (req, res) => {
  fs.readFile(file, "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Error reading file" });
    res.json(JSON.parse(data || "[]"));
  });
});

// Add new recipe
router.post("/", (req, res) => {
  const { title, ingredients, instructions, cookTime } = req.body;
  if (!title || !ingredients || !instructions) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const newRecipe = {
    id: Date.now().toString(),
    title,
    ingredients,
    instructions,
    cookTime: cookTime || null,
    difficulty: "medium"
  };

  fs.readFile(file, "utf8", (err, data) => {
    const recipes = data ? JSON.parse(data) : [];
    recipes.push(newRecipe);
    fs.writeFile(file, JSON.stringify(recipes, null, 2), () => {
      res.status(201).json(newRecipe);
    });
  });
});

module.exports = router;
