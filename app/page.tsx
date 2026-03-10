"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import links from "../links.json";

async function getPreviewImage(url: string) {
  try {
    const res = await fetch(
      `https://api.microlink.io/?url=${encodeURIComponent(url)}`
    );

    const data = await res.json();

    return data.data.image?.url || null;
  } catch {
    return null;
  }
}

export function ProductCard({ produto }: { produto: typeof links.produtos[keyof typeof links.produtos]["links"][number] }) {
  const [image, setImage] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const img = await getPreviewImage(produto.url);
      setImage(img);
    }

    load();
  }, [produto.url]);

  async function getPreviewImage(url: string) {
    const res = await fetch(
      `https://api.microlink.io/?url=${encodeURIComponent(url)}`
    );
    const data = await res.json();
    return data.data.image?.url || null;
  }

  return (
    <a
      href={produto.url}
      target="_blank"
      className="group bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden hover:border-blue-500 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10"
    >
      <div className="aspect-square relative bg-black">

        {image && (
          <Image
            src={image}
            alt={produto.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}

      </div>

      <div className="p-4">
        <h3 className="font-medium text-sm mb-2 line-clamp-2">
          {produto.name}
        </h3>

        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-green-400">
            {produto.valor}
          </span>

          {produto.valor_original !== produto.valor && (
            <span className="text-xs text-neutral-500 line-through">
              {produto.valor_original}
            </span>
          )}
        </div>
      </div>
    </a>
  );
}

export default function Home() {
  const produtos = links.produtos;

  return (
    <main className="min-h-screen bg-neutral-950 text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold mb-10 tracking-tight">
          Aoba, DevPromo na área! 🦆
        </h1>
        <h3 className="text-4xl font-bold mb-10 tracking-tight">
          Promoções de equipamentos, livros e mais!
        </h3>

        {Object.entries(produtos).map(([categoria, data]) => (
          <section key={categoria} className="mb-16">

            <div className="mb-6">
              <h2 className="text-2xl font-semibold">{categoria}</h2>
              <p className="text-neutral-400">{data.descricao}</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

              {data.links.map((produto, index) => (
                <ProductCard key={index} produto={produto} />
              ))}

            </div>

          </section>
        ))}

      </div>
    </main>
  );
}