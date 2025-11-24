import { useEffect } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { Products } from "../../components/products/products";
import { Search } from "../../components/search/search";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCategories,
  fetchProducts,
  productsActions,
  cartActions,
} from "../../store/actions";

const MainContainer = ({ className }) => {
  const {
    filteredItems: products,
    categories,
    isLoading,
    error,
    searchQuery,
  } = useSelector((state) => state.products);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleSearch = (query) => {
    dispatch(productsActions.setSearchQuery(query));
  };

  const handleAddToCard = (product) => {
    dispatch(cartActions.addToCart(product));
    console.log(`Товар ${product.title} в корзине`);
  };

  return (
    <div className={className}>
      {/* поиск */}
      <Search onSearch={handleSearch} />

      {/* категории */}

      {/* товары */}

      {isLoading ? (
        <div className="loading">Загрузка</div>
      ) : error ? (
        <div className="error">Ошибка {error}</div>
      ) : (
        <Products products={products} onAddCardBtn={handleAddToCard} />
      )}

      {/* пагинация */}
    </div>
  );
};

export const Main = styled(MainContainer)``;
