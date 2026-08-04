import * as Yup from "yup";

export interface IRegisterFormValues {
  email: string;
  password: string;
  confirmPassword: string;
  name: string;
  address: string;
  phone: string;
}

export const registerInitialValues: IRegisterFormValues = {
  email: "",
  password: "",
  confirmPassword: "",
  name: "",
  address: "",
  phone: "",
};

export const registerValidationSchema = Yup.object({
  email: Yup.string()
    .email("Debe ser un correo valido.")
    .required("Este campo es obligatorio"),
  password: Yup.string()
    .min(6, "Tu contrasena debe tener por lo menos 6 caracteres.")
    .required("Este campo es obligatorio"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")])
    .required("Este campo es obligatorio"),
  name: Yup.string().required("Este campo es obligatorio"),
  address: Yup.string().required("Este campo es obligatorio"),
  phone: Yup.string()
    .matches(/^[0-9+\-\s()]+$/, "El telefono solo debe contener números.")
    .required("Este campo es obligatorio"),
});
