import RecipeCard from "./components/RecipeCard";
import { recipes } from "./data/recipes";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div className="eyebrow"><span className="eyebrow-dot" /> GOOD FOOD, GOOD MOOD</div>
          <h1>Your next favorite<br /><em>starts here.</em></h1>
          <p className="hero-copy">
            Discover feel-good recipes made for real life. Simple ingredients,
            big flavors, and a little inspiration for every day.
          </p>
          <a className="hero-button" href="#recipes">Find your next bite <span>↓</span></a>
          <div className="hero-note"><span>✳</span> A little joy in every recipe</div>
        </div>
        <div className="hero-art" aria-label="Fresh meal inspiration">
          <div className="hero-photo hero-photo-main">
            <img src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000&q=90" alt="Fresh colorful meal in a bowl" />
          </div>
          <div className="hero-photo hero-photo-small">
            <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700&q=85" alt="Fresh ingredients and salad" />
          </div>
          <div className="floating-sticker"><span>♥</span><br />made with<br />love</div>
          <div className="hero-orbit">FRESH IDEAS · EVERY DAY · FRESH IDEAS ·</div>
        </div>
      </section>

      <section className="recipes-section" id="recipes">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> THE GOOD STUFF</div>
            <h2>What sounds <em>delicious?</em></h2>
            <p className="section-copy">A few of our current favorites, picked just for your table.</p>
          </div>
          <span className="recipe-count">{recipes.length} recipes to try <span>✳</span></span>
        </div>
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>

      <section className="about-strip" id="about">
        <span className="about-spark">✳</span>
        <p>Good food doesn’t have to be complicated. <em>Let’s make something lovely.</em></p>
        <a href="#recipes">Back to recipes ↑</a>
      </section>
      <footer className="footer">
        <LinkBrand />
        <span>Made for hungry hearts. © 2026 NextBites.</span>
      </footer>
    </main>
  );
}

function LinkBrand() {
  return <a className="brand footer-brand" href="#"><span className="brand-mark">N</span><span>next<span className="brand-accent">bites</span></span></a>;
}
