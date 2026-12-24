import { useState } from "react";
import Home from "./home/home";
import Login from "./components/login";
import Signup from "./components/signup";
import { AuthContext } from "./context/AuthProviderContext.jsx";
import { Routes, Route, Navigate } from "react-router-dom";
import { ConversationContextProvider } from "./context/ConversationContext.jsx";
import { SocketContextProvider } from "./context/SocketContext.jsx";
import { Toaster } from "react-hot-toast";

function App() {
  let initialUserState = localStorage.getItem("ChatApp");
  const [authUser, setAuthUser] = useState(
    initialUserState ? JSON.parse(initialUserState) : undefined
  );

  return (
    <ConversationContextProvider>
      <AuthContext.Provider value={[authUser, setAuthUser]}>
        <SocketContextProvider>
          <Routes>
            <Route path="/" element={authUser ? <Home /> : <Navigate to="/login" />} />
            <Route path="/login" element={authUser ? <Navigate to="/" /> : <Login />} />
            <Route path="/signup" element={authUser ? <Navigate to="/" /> : <Signup />} />
          </Routes>
          {/* sits below the 4rem page header so it never covers the back button */}
          <Toaster
            containerStyle={{ top: 76 }}
            toastOptions={{
              style: { background: "oklch(var(--n))", color: "oklch(var(--nc))" },
            }}
          />
        </SocketContextProvider>
      </AuthContext.Provider>
    </ConversationContextProvider>
  );
}

export default App;
