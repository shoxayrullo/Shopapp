// AuthProvider.tsx
import { createContext, useContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate, useLocation } from "react-router-dom";

interface AuthContextType {
    isAuthenticated: boolean | null;
    login: (token: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
    const navigate = useNavigate();
    const location = useLocation();

    const login = (token: string): void => {
        localStorage.setItem("token", token);
        setIsAuthenticated(true);
        navigate("/dashboard");
    };

    const logout = (): void => {
        localStorage.removeItem("token");
        setIsAuthenticated(false);
        navigate("/login");
    };

    const checkToken = (): void => {
        const token = localStorage.getItem("token");
        if (token && token.split(".").length === 3) {
            try {
                const decoded: { exp: number } = jwtDecode(token);
                const isValidToken: boolean = decoded.exp * 1000 > Date.now();

                if (!isValidToken) {
                    localStorage.removeItem("token");
                    setIsAuthenticated(false);
                    if (location.pathname !== "/login") {
                        navigate("/login");
                    }
                } else {
                    setIsAuthenticated(true);
                    if (location.pathname === "/login" || location.pathname === "/") {
                        navigate("/dashboard");
                    }
                }
            } catch {
                localStorage.removeItem("token");
                setIsAuthenticated(false);
                if (location.pathname !== "/login") {
                    navigate("/login");
                }
            }
        } else {
            setIsAuthenticated(false);
            if (location.pathname !== "/login") {
                navigate("/login");
            }
        }
    };

    useEffect(() => {
        checkToken();
        // const interval = setInterval(checkToken, 60_000); // проверка каждую минуту
        // return () => clearInterval(interval);
    }, []);

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
};
