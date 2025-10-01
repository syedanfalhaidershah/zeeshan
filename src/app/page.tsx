import React from "react";
import Image from "next/image";

export default function Page() {
  return (
    <main className="min-h-screen bg-pink-50">
      <nav className="flex items-center justify-between max-w-6xl mx-auto p-4">
        <div className="text-xl font-bold text-pink-700">Project 8</div>
        <div className="space-x-4 text-pink-600 hidden md:flex">
          <a>Home</a>
          <a>About</a>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-4 py-12 md:flex md:items-center md:gap-10">
        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold text-pink-800">Two-column Marketing Hero</h1>
          <p className="mt-4 text-gray-700">Simple product headline and short supporting paragraph.</p>
          <div className="mt-6 flex gap-3">
            <button className="px-4 py-2 rounded bg-pink-600 text-white">Buy Now</button>
            <button className="px-4 py-2 rounded border">Learn</button>
          </div>
        </div>

        <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <Image
            src="/anfal.jpg"
            alt="Hero"
            width={520}
            height={360}
            className="rounded-2xl shadow-lg object-cover"
          />
        </div>
      </section>
    </main>
  );
}
