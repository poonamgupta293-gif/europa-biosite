"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main>
      <h2>Something went wrong!</h2>
      <p>We couldn't load the products. Please try again.</p>
      <button onClick={() => reset()}>
        Try Again
      </button>
    </main>
  );
}