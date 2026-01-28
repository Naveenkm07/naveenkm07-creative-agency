import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-4 text-gray-600 dark:text-gray-300">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-black"
      >
        Go back home
      </Link>
    </div>
  );
}
