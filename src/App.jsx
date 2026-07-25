import { useState } from "react";
import "./App.css";
import { PageLogIn } from "./pages/log-in/PageLogIn";
import { PageHome } from "./pages/home/PageHome";

function App() {
  const [logged, setLogged] = useState(() => {
    return localStorage.getItem("logged") === "true";
  });

  function handleLogin() {
    localStorage.setItem("logged", "true");
    setLogged(true);
  }

  function handleLogout() {
    localStorage.removeItem("logged");
    setLogged(false);
  }

  return (
    <>
      {logged ? (
        <PageHome onLogout={handleLogout} />
      ) : (
        <PageLogIn onLogin={handleLogin} />
      )}
    </>
  );
}

export default App;