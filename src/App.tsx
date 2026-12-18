import { useState } from "react";
import "./App.css";
import Homepage from "./Homepage";
import Paths from "./Paths";
import Contacts from "./Contacts";
import PathDetail from "./PathDetail";

type Page =
  | { view: "home" }
  | { view: "paths" }
  | { view: "contacts" }
  | { view: "story"; title: string; imageClass: string };

function App() {
  const [page, setPage] = useState<Page>({ view: "home" });
  return (
    <main>
     {page.view === "home" && (
        <Homepage
          onDiscover={() => setPage({ view: "paths" })}
          onContacts={() => setPage({ view: "contacts" })}
        />
      )}

      {page.view === "paths" && (
        <Paths
          onBack={() => setPage({ view: "home" })}
          onSelect={(title, imageClass) =>
            setPage({ view: "story", title, imageClass })
          }
        />
      )}

      {page.view === "contacts" && (
        <Contacts
          onBack={() => setPage({ view: "home" })}
        />
      )}

      {page.view === "story" && (
        <PathDetail
          title={page.title}
          imageClass={page.imageClass}
          onBack={() => setPage({ view: "paths" })}
        />
      )}
    </main>
  );
}

export default App;