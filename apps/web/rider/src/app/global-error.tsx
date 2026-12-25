"use client";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-3 p-6">
        <h2 className="text-lg font-semibold">Application error</h2>
        <button type="button" onClick={reset} className="rounded-md border px-4 py-2 text-sm">
          Reload
        </button>
      </body>
    </html>
  );
}
