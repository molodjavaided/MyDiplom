import styled from "styled-components";

const CartItemContainer = ({ className, item, onRemove, onUpdateQuantity }) => {
  const handleRemoveItem = () => {
    onRemove(item.productId);
  };

  const handleMinusItem = () => {
    onUpdateQuantity(item.productId, item.quantity - 1);
  };

  const handlePlusItem = () => {
    onUpdateQuantity(item.productId, item.quantity + 1);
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
