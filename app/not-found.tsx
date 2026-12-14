import Link from "next/link";

export default function NotFound() {
  return (
    <main className="recipe-not-found">
      <span aria-hidden="true">🍽️</span>
      <h1>Recipe not found</h1>
      <p>
        We couldn’t find that recipe. It may have moved or the link may be
        incorrect.
      </p>
      <Link href="/#recipes" className="hero-button">
        Explore all recipes
      </Link>
    </main>
  );
}
