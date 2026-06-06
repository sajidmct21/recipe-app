// UserContext.js
import { createContext, useState } from "react";

export const LoginContext = createContext();

export const LoginProvider = ({ children }) => {
  const [isLoggedin, setIsLoggedin] = useState(false);

  return (
    <LoginContext.Provider value={{ isLoggedin, setIsLoggedin }}>
      {children}
    </LoginContext.Provider>
  );
};