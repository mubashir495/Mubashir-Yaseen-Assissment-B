import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold">Home Page</h1>
      <p className="mt-3 text-2xl">
        This is the main content of the home page.
      </p>
    </div>
  );
}
