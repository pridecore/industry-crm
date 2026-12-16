import { notFound } from "next/navigation";
import { Crm } from "@/components/crm/Crm";
import { PRODUCTS, getProduct } from "@/components/crm/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ product: p.id }));
}

export default async function Page({ params }: { params: Promise<{ product: string }> }) {
  const p = getProduct((await params).product);
  if (!p) notFound();
  return <Crm product={p} locale="en" />;
}
