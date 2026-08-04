import RegisterForm from "@/components/RegisterForm/RegisterForm";

function RegisterPage() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-sm sm:p-8">
        <h1 className="font-[family-name:var(--font-display)] text-center text-4xl tracking-wide text-text">
          Registro
        </h1>
        <p className="mt-2 mb-8 text-center text-sm text-muted">
          Crea tu cuenta en TechStore
        </p>
        <RegisterForm />
      </div>
    </section>
  );
}

export default RegisterPage;
