import { useDispatch } from "react-redux";
import styled from "styled-components";
import { removeFromCart, updateQuantity } from "../../store/slices/cart-slice";

const CartItemContainer = ({ className, item }) => {
  const dispatch = useDispatch();

  const handleRemoveItem = () => {
    dispatch(removeFromCart(item.productId));
  };

  const changingQuantity = (newQuantity) => {
    if (newQuantity >= 1) {
      dispatch(
        updateQuantity({
          productId: item.productId,
          quantity: newQuantity,
        })
      );
    }
  };

  const handleMinusItem = () => {
    changingQuantity(item.quantity - 1);
  };

  const handlePlusItem = () => {
    changingQuantity(item.quantity + 1);
  };

  return (
    <div className={className}>
      <div className="item-image">
        <img src={item.product.imageUrl} alt={item.product.title} />
      </div>

      <div className="item-info">
        <div className="item-title">{item.product.title}</div>
        <div className="item-description">{item.product.description}</div>
        <div className="item-price">Цена: {item.price} ₽</div>
      </div>

      <div className="item-controll">
        <button
          onClick={handleMinusItem}
          disabled={item.quantity <= 1}
          className="quantity-btn"
        >
          -
        </button>
        <button
          onClick={handlePlusItem}
          disabled={item.quantity >= 10} // Добавить наличие на складе
          className="quantity-btn"
        >
          +
        </button>

        <button className="remove-btn" onClick={handleRemoveItem}>
          Удалить товар из корзины
        </button>
      </div>

      <div className="item-result">{item.totalPrice} рублей</div>
    </div>
  );
};

export const CartItem = styled(CartItemContainer)``;
