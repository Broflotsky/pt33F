"use client";

import { IUserSession } from "@/interfaces/usersession.interface";
import { createContext, useContext, useEffect, useState } from "react";

// ESTO UNICAMENTE ES TYPESCRIPT, NO HACE PARTE DE LA LOGICA.
interface AuthContextProps {
  dataUser: null | IUserSession;
  setDataUser: (dataUser: IUserSession | null) => void;
  logout: () => void;
  isReady: boolean;
}

// Se asignan los valores default, son necesarios para tener algo que dar en caso de que no se tenga acceso al provider. LOS VALORES REALES SI ESTARAN EN MI PROVIDER.
export const AuthContext = createContext<AuthContextProps>({
  dataUser: null,
  setDataUser: () => {},
  logout: () => {},
  isReady: false,
});

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [dataUser, setDataUser] = useState<IUserSession | null>(null);
  const [isReady, setIsReady] = useState<boolean>(false);

  // USEEFFECT 1 Leer la localStorage solo despues de montar

  useEffect(() => {
    try {
      const stored = localStorage.getItem("userSession");
      if (stored) setDataUser(JSON.parse(stored) as IUserSession);
    } catch {
      localStorage.removeItem("userSession");
    } finally {
      setIsReady(true);
    }
  }, []);

  // USEEFFECT 2 Persistir los cambios de la sesion, isReady evitara borrar storage cuando se monte con null
  useEffect(() => {
    if (!isReady) return;
    if (dataUser) {
      localStorage.setItem("userSession", JSON.stringify(dataUser));
    } else {
      localStorage.removeItem("userSession");
    }
  }, [dataUser, isReady]);

  const logout = () => {
    setDataUser(null);
  };

  return (
    <AuthContext.Provider value={{ dataUser, setDataUser, logout, isReady }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
