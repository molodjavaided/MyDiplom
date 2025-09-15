import { Route, Routes } from "react-router-dom";
import styled from "styled-components";

const Content = styled.div`
  text-align: center;
  font-size: 3rem;
  padding: 120px 70px;
`;

const Header = () => <div>Header</div>;
const Footer = () => <div>Footer</div>;

function App() {
  return (
    <div>
      <Header />
      <Content>
        <h1>Будущий магазин</h1>
        <Routes>
          <Route path="/" element={<div>Главная</div>} />
          <Route path="/login" element={<div>Авторизация</div>} />
          <Route path="/register" element={<div>Регистрация</div>} />
          <Route path="/cart" element={<div>Корзина</div>} />
          <Route path="/users" element={<div>Пользователи</div>} />
          <Route
            path="/product/:productId"
            element={<div>Страница товара</div>}
          />
          <Route path="/admin" element={<div>Админ панель</div>} />
          <Route path="/contacts" element={<div>Контакты</div>} />
          <Route path="/admin" element={<div>Админ панель</div>} />
          <Route path="*" element={<div>Ошибка</div>} />
        </Routes>
      </Content>
      <Footer />
    </div>
  );
}

export default App;
