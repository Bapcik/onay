import { NavLink } from 'react-router-dom';
import './Navigation.css';

export const Navigation = () => {
  return (
    <div className="navigation">
      <nav>
        <ul className="header-button">
          <li>
            <NavLink to="/">Cписок транзакций</NavLink>
          </li>
          <li>
            <NavLink to="/stats">Агрегированных данных</NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};
