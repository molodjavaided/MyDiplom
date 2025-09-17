import { Route, Routes } from "react-router-dom";
import styled from "styled-components";
import { Header } from "./components";
import { ArrowBack } from "./components";

const AppColumn = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  max-width: 1400px;
  min-height: 100%;
  margin: 0 auto;
`;

const Content = styled.div`
  text-align: center;
  font-size: 3rem;
  padding: 90px 70px;
  background-color: #fff;
`;

const Footer = () => <div>Footer</div>;

function App() {
  return (
    <AppColumn>
      <ArrowBack />
      <Header />
      <Content>
        <h1>Будущий магазин</h1>
        <Routes>
          <Route path="/" element={<div>Главная</div>} />
          <Route path="/login" element={<div>Авторизация</div>} />
          <Route path="/register" element={<div>Регистрация</div>} />
          <Route path="/cart" element={<div>Корзина</div>} />
          <Route path="/users" element={<div>Пользователи</div>} />
          <Route path="/product" element={<div>Страница товара</div>} />
          <Route path="/admin" element={<div>Админ панель</div>} />
          <Route path="/contacts" element={<div>Контакты</div>} />
          <Route path="/admin" element={<div>Админ панель</div>} />
          <Route path="*" element={<div>Ошибка</div>} />
        </Routes>
      </Content>
      <Footer />
    </AppColumn>
  );
}

export default App;
