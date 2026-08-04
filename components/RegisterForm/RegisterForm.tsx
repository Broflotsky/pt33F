"use client";
import { useFormik } from "formik";
import {
  registerInitialValues,
  registerValidationSchema,
} from "./registerSchema";
import { registerUser } from "@/services/auth.service";

function RegisterForm() {
  const formik = useFormik({
    initialValues: registerInitialValues,
    validationSchema: registerValidationSchema,
    onSubmit: async (values) => {
      await registerUser(values);
    },
  });

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="mx-auto flex w-full max-w-md flex-col gap-5"
    >
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="register-email"
          className="text-sm font-medium text-text"
        >
          Email
        </label>
        <input
          id="register-email"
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
          htmlFor="register-password"
          className="text-sm font-medium text-text"
        >
          Password
        </label>
        <input
          id="register-password"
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
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="register-confirmPassword"
          className="text-sm font-medium text-text"
        >
          Confirmar password
        </label>
        <input
          id="register-confirmPassword"
          type="password"
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-text placeholder:text-muted transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          name="confirmPassword"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
        />
        {formik.errors.confirmPassword ? (
          <p className="text-sm text-red-600">
            {formik.errors.confirmPassword}
          </p>
        ) : null}
      </div>
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="register-name"
          className="text-sm font-medium text-text"
        >
          Nombre
        </label>
        <input
          id="register-name"
          type="text"
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-text placeholder:text-muted transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
        />
        {formik.errors.name ? (
          <p className="text-sm text-red-600">{formik.errors.name}</p>
        ) : null}
      </div>
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="register-address"
          className="text-sm font-medium text-text"
        >
          Direccion
        </label>
        <input
          id="register-address"
          type="text"
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-text placeholder:text-muted transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          name="address"
          value={formik.values.address}
          onChange={formik.handleChange}
        />
        {formik.errors.address ? (
          <p className="text-sm text-red-600">{formik.errors.address}</p>
        ) : null}
      </div>
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="register-phone"
          className="text-sm font-medium text-text"
        >
          Telefono
        </label>
        <input
          id="register-phone"
          type="text"
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-text placeholder:text-muted transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          name="phone"
          value={formik.values.phone}
          onChange={formik.handleChange}
        />
        {formik.errors.phone ? (
          <p className="text-sm text-red-600">{formik.errors.phone}</p>
        ) : null}
      </div>
      <button
        type="submit"
        className="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
        disabled={formik.isSubmitting}
      >
        {formik.isSubmitting ? "Registrandote..." : "Registrate"}
      </button>
    </form>
  );
}

export default RegisterForm;
