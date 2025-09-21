import styled from "styled-components";
import { ControlPanel, Logo } from "./components";
import { Link } from "react-router-dom";

const HeaderContainer = ({ className }) => {
  return (
    <header className={className}>
      <section>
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
      </section>
    </header>
  );
};

export const Header = styled(HeaderContainer)`
  position: fixed;
  height: 150px;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background-color: var(--color-black);

  section {
    width: var(--width-desktop);
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 0 auto;
  }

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

    &:hover {
      color: var(--color-platinum);
      transition: 0.3s;
      transform: scale(120%);
    }
  }
`;
