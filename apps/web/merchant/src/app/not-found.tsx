import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background p-6">
      <h2 className="text-lg font-semibold">Page not found</h2>
      <Link href="/" className="text-sm underline">
        Return home
      </Link>
    </div>
  );
}
