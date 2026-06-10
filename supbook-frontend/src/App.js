import { useState } from "react";
import Inscription from "./pages/Inscription";
import Connexion from "./pages/Connexion";
import Bibliotheque from "./pages/Bibliotheque";
import Auteurs from "./pages/Auteurs";
import Collections from "./pages/Collections";

function App() {
const [page, setPage] = useState(() => {
  const token = localStorage.getItem("token");
  return token ? "bibliotheque" : "connexion";
});
  if (page === "inscription") {
    return <Inscription allerVers={setPage} />;
  }

  if (page === "auteurs" && localStorage.getItem("token")) {
    return <Auteurs allerVers={setPage} />;
  }

  if (page === "collections" && localStorage.getItem("token")) {
    return <Collections allerVers={setPage} />;
  }

  if (page === "bibliotheque" && localStorage.getItem("token")) {
    return <Bibliotheque allerVers={setPage} />;
  }

  return <Connexion allerVers={setPage} />;
}

export default App;