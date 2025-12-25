import { createContext, useContext, useReducer } from "react";
import toast from "react-hot-toast";
import type { UserType } from "../Types/UserType";

// Types Definition
interface AuthContextType {
  user: UserType | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
}

type LoginAction = { type: "login"; payload: UserType };
type LogoutAction = { type: "logout"; payload: null };
type Action = LoginAction | LogoutAction;

// Data initialization
const AuthContext = createContext<AuthContextType>({} as AuthContextType);

const Fake_User: UserType = {
  name: "Mahdi",
  email: "mahdi@gmail.com",
  password: "1234",
};
const Initial_State = {
  user: null,
  isAuthenticated: false,
};

// Reducer Function
function authReducer(
  state: Omit<AuthContextType, "login" | "logout">,
  action: Action
) {
  switch (action.type) {
    case "login":
      return {
        user: action.payload,
        isAuthenticated: true,
      };

    case "logout":
      return {
        user: null,
        isAuthenticated: false,
      };

    default:
      return state;
  }
}

// Provider Component
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [{ user, isAuthenticated }, dispatch] = useReducer(
    authReducer,
    Initial_State
  );

  function login(email: string, password: string) {
    if (Fake_User.email === email && Fake_User.password === password) {
      dispatch({ type: "login", payload: Fake_User });
    } else {
      toast.error("Email or Password is incorrect.");
    }
  }

  function logout() {
    dispatch({ type: "logout", payload: null });
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom Hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined)
    throw new Error("AuthContext was used outside of AuthProvider.");
  return context;
};
