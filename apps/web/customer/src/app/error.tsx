"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background p-6">
      <h2 className="text-lg font-semibold">Something went wrong</h2>
      <button type="button" onClick={reset} className="rounded-md border border-border px-4 py-2 text-sm">
        Try again
      </button>
    </div>
  );
}
