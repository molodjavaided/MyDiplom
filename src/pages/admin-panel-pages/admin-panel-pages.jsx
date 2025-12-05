import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { ProductForm } from "../../components/product-form/product-form";
import { ProductsAdminList } from "../../components/products-admin-list/products-admin-list";
import { adminActions } from "../../store/actions/admin-actions";
import { fetchCategories, fetchProducts } from "../../store/actions";
import {
  addProductToServer,
  deleteProductFromServer,
  updateProductToServer,
} from "../../store/actions/admin-async";
import { useNavigate } from "react-router-dom";

const AdminPanelContainer = ({ className }) => {
  const {
    items: products,
    categories,
    editProduct,
  } = useSelector((state) => state.products);

  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleAddProduct = () => {
    dispatch(adminActions.setEditProduct(null));
    setShowForm(true);
  };

  const handleEdit = (product) => {
    dispatch(adminActions.setEditProduct(product));
    setShowForm(true);
  };

  const handleDelete = async (productId) => {
    try {
      setIsLoading(true);
      await dispatch(deleteProductFromServer(productId));
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    dispatch(adminActions.setEditProduct(null));
  };

  const handleSubmit = async (formData) => {
    try {
      setIsLoading(true);

      await dispatch(
        editProduct
          ? updateProductToServer({ ...editProduct, ...formData })
          : addProductToServer({
              ...formData,
              created: new Date().toISOString(),
            })
      );

      setShowForm(false);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
      navigate("/admin");
    }
  };

  return (
    <div className={className}>
      <h2>Админ панель</h2>

      {showForm ? (
        <ProductForm
          product={editProduct}
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={isLoading}
        />
      ) : (
        <div>
          <ProductsAdminList
            products={products}
            categories={categories}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
          <button onClick={handleAddProduct}>Добавить товар</button>
        </div>
      )}
    </div>
  );
};

export const AdminPanel = styled(AdminPanelContainer)``;
