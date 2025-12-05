import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { cartActions } from "../../store/actions";
import { Button } from "../button/button";

const ProductContainer = ({ className, product }) => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    dispatch(cartActions.addToCart(product, 1));
  };

  return (
    <div className={className}>
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image">
          <img src={product.imageUrl} alt={product.title} />
        </div>
        <div className="product-info">
          <h3 className="product-title">{product.title}</h3>
          <div className="product-info__wrapper">
            <div className="product-description">{product.description}</div>

            <div className="product-price">{product.price} Рублей</div>
          </div>
        </div>
      </Link>

      <Button
        className="addCardBtn"
        onClick={handleAddToCart}
        disabled={!product.inStock}
      >
        {!user
          ? "Авторизуйтесь"
          : product.inStock
          ? "Добавить в корзину"
          : "Нет в наличии"}
      </Button>

      {/* <div>{quantity}</div> */}
    </div>
  );
};

export const Product = styled(ProductContainer)`
  display: flex;
  flex-direction: column;
  gap: 10px;
  border: 1px solid #000;
  border-radius: 5px;
  padding: 25px;
  width: 800px;
  transition: transform 0.2s;

  .product-link {
    display: flex;
    gap: 30px;
    text-decoration: none;
    color: var(--color-black);
    align-items: center;
  }

  .product-info {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 10px;

    &__wrapper {
      display: flex;
      flex-direction: column;
      gap: 30px;
    }
  }

  &hover: {
    background-color: black;
  }

  .product-image {
    width: 150px;
    display: flex;
    border-radius: 4px;
    object-fit: cover;
  }

  img {
    width: 100%;
    height: 100%;
  }
`;
