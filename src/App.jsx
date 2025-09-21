import { Route, Routes } from "react-router-dom";
import styled from "styled-components";
import { Header } from "./components";
import { ArrowBack } from "./components";
import { RegisterForm } from "./pages";

const AppColumn = styled.div`
  display: flex;
  flex-direction: column;
  max-width: var(--width-desktop);
  min-height: 200vh;
  margin: 0 auto;
  padding-top: 150px;
`;

const Content = styled.div`
  display: flex;
  justify-content: center;
  margin: 0 auto;
  width: 100%;
`;

function App() {
  return (
    <AppColumn>
      <Header />

      <ArrowBack />
      <Content>
        <Routes>
          <Route path="/" element={<div>Главная</div>} />
          <Route path="/login" element={<div>Авторизация</div>} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/cart" element={<div>Корзина</div>} />
          <Route path="/users" element={<div>Пользователи</div>} />
          <Route path="/product" element={<div>Страница товара</div>} />
          <Route path="/admin" element={<div>Админ панель</div>} />
          <Route path="/contacts" element={<div>Контакты</div>} />
          <Route path="*" element={<div>Ошибка</div>} />
        </Routes>
      </Content>
    </AppColumn>
  );
}

export default App;
