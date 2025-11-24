import { Route, Routes } from "react-router-dom";
import styled from "styled-components";
import { Header } from "./components";
import { ArrowBack } from "./components";
// import { Authorization, Register } from "./pages";
import { Main } from "./pages/main/main";
import { ProductPage } from "./pages/product-page/product-page";
import { CartPage } from "./pages/cart/cart-page";

const AppColumn = styled.div`
  display: flex;
  flex-direction: column;
  max-width: var(--width-desktop);
  min-height: 100vh;
  margin: 0 auto;
  padding-top: 150px;

  @media (max-width: 768px) {
    max-width: 100%;
    padding-top: 120px;
  }

  @media (max-width: 480px) {
    padding-top: 100px;
  }
`;

const Content = styled.div`
  display: flex;
  justify-content: center;
  margin: 0 auto;
  width: min(100%, var(--width-desktop));
  padding: 0 clamp(var(--spacing-xs), 3vw, var(--spacing-lg));
  box-sizing: border-box;
`;

function App() {
  return (
    <AppColumn>
      <Header />

      <ArrowBack />
      <Content>
        <Routes>
          <Route path="/" element={<Main />} />
          {/* <Route path="/login" element={<Authorization />} /> */}
          {/* <Route path="/register" element={<Register />} /> */}
          <Route path="/cart" element={<CartPage />} />
          <Route path="/users" element={<div>Пользователи</div>} />
          <Route path="/product/:productId" element={<ProductPage />} />
          <Route path="/admin" element={<div>Админ панель</div>} />
          <Route path="/contacts" element={<div>Контакты</div>} />
          <Route path="*" element={<div>Ошибка</div>} />
        </Routes>
      </Content>
    </AppColumn>
  );
}

export default App;
