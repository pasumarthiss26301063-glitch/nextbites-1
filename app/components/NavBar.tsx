"use client";

import Link from "next/link";

export default function NavBar() {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <Link className="brand" href="/">
          <span className="brand-mark">N</span>
          <span>next<span className="brand-accent">bites</span></span>
        </Link>
        <div className="nav-links">
          <Link href="/" className="nav-link active">Home</Link>
          <a href="#recipes" className="nav-link">Recipes</a>
          <a href="#about" className="nav-link">About</a>
        </div>
        <a className="nav-cta" href="#recipes">Explore recipes <span>↗</span></a>
      </nav>
    </header>
  );
}
