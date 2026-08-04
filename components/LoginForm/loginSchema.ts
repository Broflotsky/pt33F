//* 1- Determinar la interfaz TS de los valores/inputs de mi formulario.
// 2- Declaracion de mis valores iniciales
//! 3- Esquema de validacion construido con YUP

import * as Yup from "yup";

export interface ILoginFormValues {
  email: string;
  password: string;
}

export const loginInitialValues: ILoginFormValues = {
  email: "",
  password: "",
};

export const loginValidationSchema = Yup.object({
  email: Yup.string()
    .email("Debe ser un correo valido.")
    .required("Este campo es obligatorio"),
  password: Yup.string()
    .min(6, "Tu contrasena debe tener por lo menos 6 caracteres.")
    .required("Este campo es obligatorio"),
});
