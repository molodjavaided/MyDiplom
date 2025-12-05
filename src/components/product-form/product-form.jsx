import { useState } from "react";
import styled from "styled-components";

const ProductFormContainer = ({
  className,
  product,
  categories,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState({
    title: product?.title || "",
    description: product?.description || "",
    price: product?.price || "",
    imageUrl: product?.imageUrl || "",
    categoryId: product?.categoryId || "",
    inStock: product?.inStock || false,
  });

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit(formData);
  };
  if (isLoading) {
    return <div className={className}>Загрузка</div>;
  }
  return (
    <form className={className} onSubmit={handleSubmit}>
      <input
        type="text"
        value={formData.title}
        placeholder="Название товара"
        onChange={(event) =>
          setFormData((data) => ({ ...data, title: event.target.value }))
        }
        required
      />
      <input
        type="text"
        value={formData.description}
        placeholder="Описание товара"
        onChange={(event) =>
          setFormData((data) => ({ ...data, description: event.target.value }))
        }
        required
      />
      <input
        type="text"
        value={formData.price}
        placeholder="Цена товара"
        onChange={(event) =>
          setFormData((data) => ({ ...data, price: event.target.value }))
        }
        required
      />
      <input
        type="text"
        value={formData.imageUrl}
        placeholder="Ссылка на фото товара"
        onChange={(event) =>
          setFormData((data) => ({ ...data, imageUrl: event.target.value }))
        }
        required
      />
      <select
        value={formData.categoryId}
        onChange={(event) =>
          setFormData((data) => ({ ...data, categoryId: event.target.value }))
        }
      >
        <option value="">Выберите категорию</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
      <input
        type="checkbox"
        checked={formData.inStock}
        onChange={(event) =>
          setFormData((data) => ({ ...data, inStock: event.target.checked }))
        }
        required
      />

      <div className="buttons">
        <button type="submit">Созранить</button>
        <button type="button" onClick={onCancel}>
          Отмена
        </button>
      </div>
    </form>
  );
};

export const ProductForm = styled(ProductFormContainer)``;
