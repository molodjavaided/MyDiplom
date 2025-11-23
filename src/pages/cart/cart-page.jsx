import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { clearCart } from "../../store/slices/cart-slice";
import { CartItem } from "../../components/cart-item/cart-item";

const CartPageContainer = ({ className }) => {
  const dispatch = useDispatch();
  const { items, totalPrice, totalQuantity } = useSelector(
    (state) => state.cart
  );

  if (items.length === 0) {
    return (
      <div className="">
        <h2>Ваша корзина пуста</h2>
      </div>
    );
  }

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  return (
    <div className={className}>
      <h2>Ваши товары</h2>

      <div className="cart-items">
        {items.map((item) => (
          <CartItem key={item.productId} item={item} />
        ))}
      </div>

      <div className="cart-result">
        <div className="cart-total-quantity">Товар {totalQuantity} шт</div>
        <div className="cart-total-price">К оплате {totalPrice} рублей</div>
      </div>

      <button className="cart-clear__btn" onClick={handleClearCart}>
        Очистить корзину
      </button>
    </div>
  );
};

export const CartPage = styled(CartPageContainer)``;
