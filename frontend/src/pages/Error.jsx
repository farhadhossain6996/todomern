import { Link } from "react-router";

export default function Error() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-bold text-neutral-900">Page Not Found</h1>
      <Link
        to="/"
        className="mt-4 rounded-md bg-[#f03e2f] px-4 py-2 text-sm font-semibold text-white"
      >
        Back to Home
      </Link>
    </section>
  );
}