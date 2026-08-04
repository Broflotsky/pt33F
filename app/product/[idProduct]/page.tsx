import AddToCartButton from "@/components/AddToCartButton/AddToCartButton";
import { IProduct } from "@/interfaces/product.interface";
import { getProductById } from "@/services/products.service";
import Image from "next/image";
import { notFound } from "next/navigation";

interface ProductPageByIdProps {
  params: {
    idProduct: string;
  };
}

async function ProductDetail({ params }: ProductPageByIdProps) {
  const { idProduct } = await params;

  let product: IProduct;

  try {
    product = await getProductById(idProduct);
  } catch (error) {
    console.error(error);
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-wide text-text sm:text-5xl">
        {product.name}
      </h1>

      <section className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
        <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-[radial-gradient(circle_at_30%_20%,color-mix(in_srgb,var(--primary)_10%,white),var(--surface)_65%)]">
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-6"
          />
        </div>

        <section className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-sm lg:p-8">
          <span className="text-sm leading-relaxed text-muted">
            {product.description}
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-4xl tracking-wide text-accent">
            $ {product.price}
          </h2>
          <h2 className="font-[family-name:var(--font-display)] text-4xl tracking-wide text-accent">
            {product.stock}
          </h2>
          <AddToCartButton product={product} />
        </section>
      </section>
    </div>
  );
}

export default ProductDetail;
