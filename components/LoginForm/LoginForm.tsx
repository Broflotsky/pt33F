"use client";
import { useFormik } from "formik";
import { loginInitialValues, loginValidationSchema } from "./loginSchema";
import { loginUser } from "@/services/auth.service";
import { useAuth } from "@/context/AuthContext";

function LoginForm() {
  const { setDataUser } = useAuth();
  const formik = useFormik({
    initialValues: loginInitialValues,
    validationSchema: loginValidationSchema,
    onSubmit: async (values) => {
      const responseLogin = await loginUser(values);
      //Va a disparar un CAMBIO de la informacion de Datauser en mi CONTEXTO
      setDataUser(responseLogin);
    },
  });

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="mx-auto flex w-full max-w-md flex-col gap-5"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="login-email" className="text-sm font-medium text-text">
          Email
        </label>
        <input
          id="login-email"
          type="email"
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-text placeholder:text-muted transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
        />
        {formik.errors.email ? (
          <p className="text-sm text-red-600">{formik.errors.email}</p>
        ) : null}
      </div>
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="login-password"
          className="text-sm font-medium text-text"
        >
          Password
        </label>
        <input
          id="login-password"
          type="password"
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-text placeholder:text-muted transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
        />
        {formik.errors.password ? (
          <p className="text-sm text-red-600">{formik.errors.password}</p>
        ) : null}
      </div>
      <button
        type="submit"
        className="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Iniciar sesion
      </button>
    </form>
  );
}

export default LoginForm;
