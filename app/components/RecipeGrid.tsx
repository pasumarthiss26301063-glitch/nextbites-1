"use client";

import { useState } from "react";
import type { Recipe } from "../data/recipes";
import RecipeCard from "./RecipeCard";

type RecipeGridProps = {
  recipes: Recipe[];
};

export default function RecipeGrid({ recipes }: RecipeGridProps) {
  const [search, setSearch] = useState("");

  const filteredRecipes = recipes.filter((recipe) => {
    const query = search.trim().toLowerCase();
    return (
      recipe.title.toLowerCase().includes(query) ||
      recipe.cuisine.toLowerCase().includes(query)
    );
  });

  return (
    <>
      <div className="recipe-search">
        <label className="sr-only" htmlFor="recipe-search-input">Search recipes</label>
        <span aria-hidden="true">⌕</span>
        <input
          id="recipe-search-input"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search recipes by name or cuisine..."
        />
        {search && (
          <button type="button" className="clear-search" onClick={() => setSearch("")}>
            Clear
          </button>
        )}
      </div>
      <p className="search-results" aria-live="polite">
        {search.trim()
          ? `${filteredRecipes.length} recipe${filteredRecipes.length === 1 ? "" : "s"} found`
          : `Showing all ${recipes.length} recipes`}
      </p>
      {filteredRecipes.length > 0 ? (
        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="no-recipes">
          <span aria-hidden="true">🥑</span>
          <h3>No recipes match “{search}”</h3>
          <p>Try another recipe name or cuisine.</p>
          <button type="button" onClick={() => setSearch("")}>Show all recipes</button>
        </div>
      )}
    </>
  );
}
