"use client";

import { useState } from "react";
import type { Recipe } from "../data/recipes";
import RecipeCard from "./RecipeCard";

export default function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  const [search, setSearch] = useState("");

  const filteredRecipes = recipes.filter((recipe) =>
    `${recipe.title} ${recipe.cuisine}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={{ margin: "25px 0", maxWidth: "500px" }}>
        <input
          type="search"
          placeholder="🔍 Search recipes by name or cuisine..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "16px 20px",
            border: "1px solid #d9dfd3",
            borderRadius: "12px",
            fontSize: "16px",
            background: "#fff",
            color: "#252820",
            outline: "none"
          }}
        />
      </div>

      <p>{filteredRecipes.length} recipes found</p>

      {filteredRecipes.length > 0 ? (
        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <p>No recipes found. Try another search!</p>
      )}
    </div>
  );
}
