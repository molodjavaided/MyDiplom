import styled from "styled-components";
import { getNameCategory } from "../../utils/getNameCategory";

const ProductsAdminListContainer = ({
  className,
  products,
  categories = [],
  onEdit,
  onDelete,
}) => {
  return (
    <table className={className}>
      <thead>
        <tr>
          <th>Категория</th>
          <th>Название</th>
          <th>Цена</th>
          <th>Наличие</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product.id}>
            <td>{getNameCategory(categories, product.categoryId)}</td>
            <td>{product.title}</td>
            <td>{product.price}</td>
            <td>{product.inStock ? "В наличии" : "Нет в наличии"}</td>
            <td>
              <button onClick={() => onEdit(product)}>Редактировать</button>
              <button onClick={() => onDelete(product.id)}>Удалить</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export const ProductsAdminList = styled(ProductsAdminListContainer)``;
