"use client";

import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { createOrder } from "@/services/orders.service";
import Link from "next/link";

function CartPage() {
  const { cartItems, getIdItems, clearCart, removeToCart } = useCart();
  const { dataUser } = useAuth();
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = async () => {
    if (!dataUser?.token) {
      return;
    }
    await createOrder(getIdItems(), dataUser.token);
    clearCart();
  };

  return (
    <section className="bg-background py-8 antialiased md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-(family-name:--font-display) text-3xl tracking-wide text-text sm:text-4xl">
          Shopping Cart
        </h2>

        <div className="mt-6 sm:mt-8 md:gap-6 lg:flex lg:items-start xl:gap-8">
          <div className="mx-auto w-full flex-none lg:max-w-2xl xl:max-w-4xl">
            <div className="space-y-6">
              {cartItems.length === 0 ? (
                <div className="rounded-xl border border-border bg-surface p-6 text-center shadow-sm">
                  <p className="text-base text-muted">Tu carrito está vacío.</p>
                  <Link
                    href="/"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary underline hover:no-underline"
                  >
                    Continuar comprando
                  </Link>
                </div>
              ) : (
                cartItems.map((product) => (
                  <div
                    key={product.id}
                    className="rounded-xl border border-border bg-surface p-4 shadow-sm md:p-6"
                  >
                    <div className="space-y-4 md:flex md:items-center md:justify-between md:gap-6 md:space-y-0">
                      <Link
                        href={`/product/${product.id}`}
                        className="w-20 shrink-0 md:order-1"
                      >
                        <img
                          className="h-20 w-20 rounded-lg object-cover"
                          src={product.image}
                          alt={product.name}
                        />
                      </Link>

                      <div className="w-full min-w-0 flex-1 space-y-4 md:order-2 md:max-w-md">
                        <Link
                          href={`/product/${product.id}`}
                          className="text-base font-medium text-text transition hover:text-primary hover:underline"
                        >
                          {product.name}
                        </Link>

                        <p className="text-sm text-muted line-clamp-2">
                          {product.description}
                        </p>

                        <p className="font-[family-name:var(--font-display)] text-lg tracking-wide text-accent">
                          ${product.price.toFixed(2)}
                        </p>

                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => removeToCart(product.id)}
                            className="inline-flex items-center text-sm font-medium text-red-600 transition hover:underline"
                          >
                            <svg
                              className="me-1.5 h-5 w-5"
                              aria-hidden="true"
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M6 18 17.94 6M18 18 6.06 6"
                              />
                            </svg>
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-4xl flex-1 space-y-6 lg:mt-0 lg:w-full">
            <div className="space-y-4 rounded-xl border border-border bg-surface p-4 shadow-sm sm:p-6">
              <p className="font-(family-name:--font-display) text-2xl tracking-wide text-text">
                Order summary
              </p>

              <div className="space-y-4">
                <div className="space-y-2">
                  <dl className="flex items-center justify-between gap-4">
                    <dt className="text-base font-normal text-muted">
                      Original price
                    </dt>
                    <dd className="text-base font-medium text-text">
                      ${total.toFixed(2)}
                    </dd>
                  </dl>
                </div>

                <dl className="flex items-center justify-between gap-4 border-t border-border pt-2">
                  <dt className="text-base font-bold text-text">Total</dt>
                  <dd className="text-base font-bold text-accent">
                    ${total.toFixed(2)}
                  </dd>
                </dl>
              </div>

              <button
                type="button"
                disabled={cartItems.length === 0}
                onClick={handleCheckout}
                className="flex w-full items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-accent focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-55"
              >
                Terminar la compra
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CartPage;
