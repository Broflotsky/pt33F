import Card from "@/components/Card/Card";
import { getAllProducts } from "@/services/products.service";
import Image from "next/image";
import Link from "next/link";

const FEATURED_IMAGE =
  "https://www.apple.com/v/macbook-air/a/images/meta/og__d5k62k8b4qka.png";

const trustItems = [
  {
    title: "Envío confiable",
    text: "Despacho rápido y seguimiento en cada pedido.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        <circle cx="17" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
      </svg>
    ),
  },
  {
    title: "Compra segura",
    text: "Protección de datos y pagos con respaldo.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    title: "Soporte real",
    text: "Acompañamiento antes y después de tu compra.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
  },
] as const;

export default async function Home() {
  const allProducts = await getAllProducts();

  return (
    <main>
      <section
        aria-labelledby="home-brand"
        className="relative isolate flex min-h-[min(92vh,52rem)] items-end overflow-hidden bg-[radial-gradient(ellipse_80%_60%_at_70%_40%,rgba(37,99,235,0.45),transparent_55%),linear-gradient(145deg,var(--text)_0%,var(--accent)_55%,#001a7a_100%)] text-white"
      >
        <div className="absolute inset-0 -z-10" aria-hidden>
          <Image
            src={FEATURED_IMAGE}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-right opacity-35 mix-blend-luminosity"
          />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <p
            id="home-brand"
            className="animate-[hero-rise_700ms_ease-out_both] font-[family-name:var(--font-display)] text-[clamp(3.5rem,10vw,6.5rem)] leading-[0.95] tracking-[0.06em]"
          >
            TechStore
          </p>
          <h1 className="mt-4 max-w-[20ch] animate-[hero-rise_700ms_ease-out_120ms_both] font-[family-name:var(--font-body)] text-[clamp(1.125rem,2.2vw,1.375rem)] leading-snug font-medium text-white/92">
            Tecnología seleccionada para comprar con confianza
          </h1>
          <p className="mt-3 max-w-[34ch] animate-[hero-rise_700ms_ease-out_220ms_both] text-[0.95rem] leading-relaxed text-white/70">
            Catálogo curado, precios claros y una experiencia de compra pensada
            para decidir sin fricción.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-[hero-rise_700ms_ease-out_320ms_both]">
            <a
              href="#productos"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:translate-y-px"
            >
              Explorar productos
            </a>
            <Link
              href="/cart"
              className="inline-flex items-center justify-center rounded-lg border border-white/45 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-px"
            >
              Ver carrito
            </Link>
          </div>
        </div>
      </section>

      <section
        className="border-y border-border bg-surface"
        aria-label="Beneficios de compra"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-7 sm:px-6 md:grid-cols-3 md:gap-8 lg:px-8">
          {trustItems.map((item) => (
            <div key={item.title} className="flex items-start gap-3.5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                {item.icon}
              </div>
              <div>
                <p className="text-sm font-semibold text-text">{item.title}</p>
                <p className="mt-0.5 text-[0.8125rem] leading-snug text-muted">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="productos"
        aria-labelledby="catalog-title"
        className="bg-[linear-gradient(180deg,color-mix(in_srgb,var(--primary)_4%,white)_0%,var(--background)_28%)] py-14 pb-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="mb-8">
            <h2
              id="catalog-title"
              className="font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,2.75rem)] leading-tight tracking-wide text-text"
            >
              Productos
            </h2>
            <p className="mt-2 max-w-xl text-[0.975rem] leading-relaxed text-muted">
              Elige entre dispositivos listos para enviar. Stock actualizado y
              detalle transparente en cada ficha.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {allProducts.map((product) => (
              <Card key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
