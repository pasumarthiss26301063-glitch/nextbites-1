import Link from "next/link";
import type { Recipe } from "../data/recipes";

type RecipeCardProps = {
  recipe: Recipe;
};

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Link
      href={`/recipe/${recipe.id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <article className="recipe-card">
        <div className="recipe-image-wrap">
          <img
            className="recipe-image"
            src={recipe.image}
            alt={recipe.title}
          />
          <span className="recipe-category">{recipe.category}</span>
        </div>

        <div className="recipe-card-content">
          <div className="recipe-meta">
            <span>◷ {recipe.minutes} min</span>
            <span>{recipe.difficulty}</span>
          </div>
          <h3>{recipe.title}</h3>
          <p>{recipe.description}</p>
          <div className="recipe-card-footer">
            <span className="cuisine">{recipe.cuisine} cuisine</span>
            <span className="card-arrow" aria-hidden="true">↗</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
