import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { cartActions } from "../../store/actions";

const ProductContainer = ({ className, product }) => {
  const dispatch = useDispatch();
  const { addToCart } = cartActions;

  const handleAddToCart = () => {
    dispatch(addToCart(product, 1));
  };

  return (
    <div className={className}>
      <Link to={`/product/${product.id}`} className="card-link">
        <div className="card">
          <h3>{product.title}</h3>
          <div className="image">
            <img src={product.imageUrl} alt={product.title} />
          </div>

          <div className="price">{product.price} Рублей</div>

          <div className="description">{product.description}</div>

          <div>{product.createdAt}</div>
        </div>
      </Link>

      <button
        className="addCardBtn"
        onClick={handleAddToCart}
        disabled={!product.inStock}
      >
        {product.inStock ? "В корзину" : "Нет в наличии"}
      </button>

      {/* <div>{quantity}</div> */}
    </div>
  );
};

export const Product = styled(ProductContainer)`
  border: 1px solid #000;
  border-radius: 5px;
  padding: 10px;
  width: 400px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;

  &hover: {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  }

  .image {
    width: 150px;
    height: 150px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    overflow: hidden;
  }

  img {
    width: 100%;
    height: 100%;
  }
`;
