import { Link } from 'react-router';
import { Outlet } from 'react-router';
import { useUsername } from './context/UsernameContext';
import { usePokeVisit } from './context/PokeVisitContext';
import { PokeVisitProvider } from './context/PokeVisitContext';
import { UsernameProvider } from './context/UsernameContext';

function LayoutContent() {
  const { username } = useUsername();
  const { state } = usePokeVisit();

  return (
    <>
      <header className="navbar">
        <nav className="nav-container">
          <div className="nav-links">
            <Link to="/" className="nav-link">🏠 Home</Link>
            <Link to="/profile" className="nav-link">👤 Profile</Link>
          </div>
          <div className="nav-user">
            <span className="welcome-text">
              Welcome, <strong>{username}</strong>!
            </span>
            <span className="pokemon-count">
              Visited Pokémon: <strong>{state.length}</strong>
            </span>
          </div>
        </nav>
      </header>
      <main className="main-container">
        <Outlet />
      </main>
    </>
  );
}

export default function Layout() {
  return (
    <UsernameProvider>
      <PokeVisitProvider>
        <LayoutContent />
      </PokeVisitProvider>
    </UsernameProvider>
  );
}