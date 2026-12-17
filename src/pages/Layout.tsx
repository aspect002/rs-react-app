import { NavLink, Outlet } from 'react-router';

export const Layout = () => {
  return (
    <>
      <header>
        <nav>
          <NavLink to="/characters?page=1">Catalog</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
};
