import { NavLink } from 'react-router';
import { useTheme } from '../context/ThemeContext';
import { CartFlyout } from './CartFlyout';

export const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="app-header">
      <div className="header-left">
        <strong>Mini-Shop</strong>
        <nav className="header-nav">
          <NavLink to="/">Catalog</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </div>
      <div className="header-right">
        <button type="button" onClick={toggleTheme}>
          Theme: {theme === 'light' ? 'Dark' : 'Light'}
        </button>
        <CartFlyout />
      </div>
    </header>
  );
};
