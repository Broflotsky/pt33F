import { ILoginFormValues } from "@/components/LoginForm/loginSchema";
import { IRegisterFormValues } from "../components/RegisterForm/registerSchema";

const APIURL = process.env.NEXT_PUBLIC_APIURL;

export const registerUser = async (userData: IRegisterFormValues) => {
  try {
    const responseRegister = await fetch(`${APIURL}/users/register`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    if (responseRegister.ok) {
      return responseRegister.json();
    } else {
      throw new Error("No pudimos completar tu registro");
    }
  } catch (error) {
    throw new Error(error as string);
  }
};

export const loginUser = async (userData: ILoginFormValues) => {
  try {
    const responseLogin = await fetch(`${APIURL}/users/login`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    if (responseLogin.ok) {
      return responseLogin.json();
    } else {
      throw new Error("No pudimos loguearte");
    }
  } catch (error) {
    throw new Error(error as string);
  }
};
