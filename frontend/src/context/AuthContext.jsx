import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext();

function AuthProvider({ children }) {

  const [isAuthenticated,
    setIsAuthenticated] =
    useState(false);

  useEffect(() => {

    const storedAuth =
      localStorage.getItem(
        "isAuthenticated"
      );

    if (storedAuth === "true") {
      setIsAuthenticated(true);
    }

  }, []);

  const login = () => {

    setIsAuthenticated(true);

    localStorage.setItem(
      "isAuthenticated",
      "true"
    );

  };

  const logout = () => {

    setIsAuthenticated(false);

    localStorage.removeItem(
      "isAuthenticated"
    );

  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;

export const useAuth = () =>
  useContext(AuthContext);