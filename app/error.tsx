"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="loading-page">
      <h2>Oops! Something went wrong.</h2>
      <p>We couldn't load this page. Please try again.</p>
      <button onClick={() => reset()}>
        Try Again
      </button>
    </main>
  );
}
