import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { CartItem } from "../../components/cart-item/cart-item";
import { cartActions } from "../../store/actions";

const CartPageContainer = ({ className }) => {
  const dispatch = useDispatch();
  const { items, totalPrice, totalQuantity } = useSelector(
    (state) => state.cart
  );

  const handleUpdateQuantity = (productId, quantity) => {
    dispatch(cartActions.updateQuantity(productId, quantity));
  };

  const handleRemoveItem = (productId) => {
    dispatch(cartActions.removeFromCart(productId));
  };

  const handleClearCart = () => {
    dispatch(cartActions.clearCart());
  };

  if (items.length === 0) {
    return (
      <div className="">
        <h2>Ваша корзина пуста</h2>
      </div>
    );
  }

  return (
    <div className={className}>
      <h2>Ваши товары</h2>

      <div className="cart-items">
        {items.map((item) => (
          <CartItem
            key={item.productId}
            item={item}
            onRemove={handleRemoveItem}
            onUpdateQuantity={handleUpdateQuantity}
          />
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
