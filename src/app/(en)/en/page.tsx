import { PRODUCTS } from "@/components/crm/products";

// Список галузей: кожна - та сама CRM з іншими даними й кольорами
export default function Page() {
  return (
    <main className="mx-auto grid max-w-xl gap-6 px-5 py-16">
      <h1 className="text-2xl font-medium">One CRM, five industries</h1>
      <ul className="grid gap-2">
        {PRODUCTS.map((p) => (
          <li key={p.id}>
            <a href={`/en/${p.id}`} className="flex justify-between rounded-xl border border-white/10 px-4 py-3 hover:border-white/30">
              <span>{p.brand}</span>
              <span className="text-white/60">{p.copy.en.tagline}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
