import { IProduct } from "@/interfaces/product.interface";
import Image from "next/image";
import AddToCartButton from "../AddToCartButton/AddToCartButton";

interface CardProps {
  product: IProduct;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

function getStockState(stock: number) {
  if (stock <= 0) {
    return {
      label: "Agotado",
      className: "bg-red-600/10 text-red-600",
    };
  }
  if (stock <= 5) {
    return {
      label: "Últimas unidades",
      className: "bg-warning/15 text-warning",
    };
  }
  return {
    label: "En stock",
    className: "bg-success/15 text-success",
  };
}

function Card({ product }: CardProps) {
  const stockState = getStockState(product.stock);
  const isAvailable = product.stock > 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[0_12px_28px_-16px_color-mix(in_srgb,var(--text)_28%,transparent)] focus-within:border-primary focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary/35">
      <div className="relative aspect-square overflow-hidden bg-[radial-gradient(circle_at_30%_20%,color-mix(in_srgb,var(--primary)_10%,white),var(--surface)_65%)]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-5 transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 px-5 pt-4 pb-5">
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.6875rem] font-semibold tracking-wide uppercase ${stockState.className}`}
          >
            <span className="size-1.5 rounded-full bg-current" aria-hidden />
            {stockState.label}
          </span>
          <span className="text-xs text-muted">{product.stock} uds.</span>
        </div>

        <h3 className="text-[1.05rem] leading-snug font-semibold text-text">
          {product.name}
        </h3>
        <p className="font-[family-name:var(--font-display)] text-3xl leading-none tracking-wide text-accent">
          {formatPrice(product.price)}
        </p>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">
          {product.description}
        </p>

        <div className="mt-auto flex items-center pt-1">
          {/* <button
            type="button"
            disabled={!isAvailable}
            aria-disabled={!isAvailable}
            className="inline-flex items-center justify-center rounded-lg bg-primary px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-55"
          >
            {isAvailable ? "Agregar al carrito" : "No disponible"}
          </button> */}
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}

export default Card;
