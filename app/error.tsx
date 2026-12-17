"use client";
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="min-h-screen bg-dots flex items-center justify-center p-8">
      <div className="bg-white border-2 border-black rounded-xl shadow-brutal-lg p-8 max-w-lg">
        <h1 className="font-display text-3xl font-extrabold mb-2">Something cracked.</h1>
        <p className="mb-6 text-sm">{error.message}</p>
        <button onClick={reset} className="btn-push px-6 py-3 font-bold">Try again</button>
      </div>
    </main>
  );
}
