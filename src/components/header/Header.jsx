import styled from "styled-components";
import { ControlPanel, Logo } from "./components";
import { Link } from "react-router-dom";

const HeaderContainer = ({ className }) => {
  return (
    <header className={className}>
      <Link to="/">
        <Logo />
      </Link>

      <nav>
        <ul>
          <li>
            <Link to="/">Главная</Link>
          </li>
          <li>
            <Link to="/product">Товары</Link>
          </li>
          <li>
            <Link to="/contacts">Контакты</Link>
          </li>
          <li>
            <Link to="/admin">О нас</Link>
          </li>
        </ul>
      </nav>

      <ControlPanel />
    </header>
  );
};

export const Header = styled(HeaderContainer)`
  display: flex;
  height: 80px;
  align-items: center;
  justify-content: space-between;
  padding: 80px 0;

  nav ul {
    display: flex;
    justify-content: space-between;
    list-style: none;
    gap: 10rem;
  }

  nav a {
    display: flex;
    color: var(--color-silver);
    align-items: center;
    text-decoration: none;
    font-weight: 500;

    &:hover {
      color: var(--color-black);
      transition: 0.3s;
      transform: scale(120%);
    }
  }
`;
