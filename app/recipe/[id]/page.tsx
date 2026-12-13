import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe } from "../../data/recipes";

type RecipePageProps = {
  params: Promise<{ id: string }>;
};

export default async function RecipePage({ params }: RecipePageProps) {
  const { id } = await params;
  const recipe = getRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="recipe-detail-page">
      <div className="recipe-detail-container">
        <Link href="/#recipes" className="back-to-recipes">← Back to all recipes</Link>
        <div className="recipe-detail-hero">
          <div className="recipe-detail-copy">
            <span className="recipe-detail-category">{recipe.category}</span>
            <h1>{recipe.title}</h1>
            <p>{recipe.description}</p>
            <div className="recipe-detail-meta">
              <span>◷ {recipe.minutes} minutes</span>
              <span>{recipe.cuisine} cuisine</span>
              <span>{recipe.difficulty}</span>
            </div>
          </div>
          <div className="recipe-detail-image">
            <Image src={recipe.image} alt={recipe.title} fill sizes="(max-width: 760px) 100vw, 50vw" unoptimized />
          </div>
        </div>

        <div className="recipe-detail-content">
          <section className="recipe-detail-list">
            <span className="eyebrow"><span className="eyebrow-dot" /> WHAT YOU NEED</span>
            <h2>Ingredients</h2>
            <ul>
              {recipe.ingredients.map((ingredient, index) => (
                <li key={`${recipe.id}-ingredient-${index}`}>{ingredient}</li>
              ))}
            </ul>
          </section>
          <section className="recipe-detail-list">
            <span className="eyebrow"><span className="eyebrow-dot" /> LET’S GET COOKING</span>
            <h2>Instructions</h2>
            <ol>
              {recipe.steps.map((step, index) => (
                <li key={`${recipe.id}-step-${index}`}>
                  <span className="step-number">{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </main>
  );
}
