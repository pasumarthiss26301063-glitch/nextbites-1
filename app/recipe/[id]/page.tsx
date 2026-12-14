import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { recipes, getRecipe } from "../../data/recipes";

export function generateStaticParams(): { id: string }[] {
  return recipes.map((recipe) => ({
    id: recipe.id,
  }));
}

async function RecipeDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = getRecipe(id);

  // Unknown recipe IDs must render the app's custom 404 page.
  if (!recipe) {
    notFound();
  }

  return (
    <main style={{ maxWidth: "900px", margin: "40px auto", padding: "20px" }}>
      <Link href="/" style={{ color: "#526b45", textDecoration: "none" }}>
        ← Back to recipes
      </Link>

      <h1 style={{ fontSize: "36px", marginTop: "25px" }}>
        {recipe.title}
      </h1>

      <p>{recipe.description}</p>
      <p>{recipe.minutes} minutes · {recipe.difficulty} · {recipe.cuisine}</p>

      <Image
        src={recipe.image}
        alt={recipe.title}
        width={900}
        height={550}
        unoptimized
        style={{ width: "100%", height: "auto", borderRadius: "16px" }}
      />

      <h2>Ingredients</h2>
      <ul>
        {recipe.ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>

      <h2>Cooking Instructions</h2>
      <ol>
        {recipe.steps.map((step, index) => (
          <li key={index} style={{ marginBottom: "12px" }}>
            {step}
          </li>
        ))}
      </ol>
    </main>
  );
}

export default function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p style={{ padding: "30px" }}>Loading recipe...</p>}>
      <RecipeDetails params={params} />
    </Suspense>
  );
}
