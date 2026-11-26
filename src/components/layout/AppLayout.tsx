import { Outlet, Link } from "react-router";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { MainContent } from "./MainContent";
import { Section } from "../shared/Section";
import { useLocalStorage } from "../../hooks/useLocalStorage";

type AppLayoutProps = {
  onLogout: () => void;
};

export function AppLayout({ onLogout }: AppLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useLocalStorage<boolean>("taskflow.sidebarOpen", true);

  return (
    <>
      <Header title="TaskFlow" />
      <div>
        <button type="button" onClick={onLogout}>
          Logout
        </button>
      </div>
      <button
        type="button"
        onClick={() => setIsSidebarOpen((prev) => !prev)}
        aria-expanded={isSidebarOpen}
        aria-controls="app-sidebar"
      >
        {isSidebarOpen ? "Hide Sidebar" : "Show Sidebar"}
      </button>

      {isSidebarOpen && <Sidebar />}

      <MainContent>
        <Outlet />
      </MainContent>

      <Section title="Links">
        <div>
          <Link to="/login">Go to Login Page</Link>
          <br />
          <a href="/playground.html" target="_blank" rel="noopener noreferrer">
            Open Playground
          </a>
        </div>
      </Section>

      <footer>
        <p>Copyright © 2026 Ayal Laufer</p>
      </footer>
    </>
  );
}
