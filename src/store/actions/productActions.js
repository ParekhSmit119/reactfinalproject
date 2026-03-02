const API_URL = "http://localhost:5000/products";

// Action creators
const fetchProductsRequest = () => ({ type: "FETCH_PRODUCTS_REQUEST" });
const fetchProductsSuccess = (products) => ({
  type: "FETCH_PRODUCTS_SUCCESS",
  payload: products,
});
const fetchProductsFailure = (error) => ({
  type: "FETCH_PRODUCTS_FAILURE",
  payload: error,
});

const addProductRequest = () => ({ type: "ADD_PRODUCT_REQUEST" });
const addProductSuccess = (product) => ({
  type: "ADD_PRODUCT_SUCCESS",
  payload: product,
});
const addProductFailure = (error) => ({
  type: "ADD_PRODUCT_FAILURE",
  payload: error,
});

const updateProductRequest = () => ({ type: "UPDATE_PRODUCT_REQUEST" });
const updateProductSuccess = (product) => ({
  type: "UPDATE_PRODUCT_SUCCESS",
  payload: product,
});
const updateProductFailure = (error) => ({
  type: "UPDATE_PRODUCT_FAILURE",
  payload: error,
});

const deleteProductRequest = () => ({ type: "DELETE_PRODUCT_REQUEST" });
const deleteProductSuccess = (id) => ({
  type: "DELETE_PRODUCT_SUCCESS",
  payload: id,
});
const deleteProductFailure = (error) => ({
  type: "DELETE_PRODUCT_FAILURE",
  payload: error,
});

// Thunks
export const fetchProducts = () => async (dispatch) => {
  dispatch(fetchProductsRequest());
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    const data = await response.json();
    dispatch(fetchProductsSuccess(data));
  } catch (error) {
    dispatch(fetchProductsFailure(error.message));
  }
};

export const addProduct = (product) => async (dispatch) => {
  dispatch(addProductRequest());
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });
    if (!response.ok) {
      throw new Error("Failed to add product");
    }
    const data = await response.json();
    dispatch(addProductSuccess(data));
  } catch (error) {
    dispatch(addProductFailure(error.message));
  }
};

export const updateProduct = (id, product) => async (dispatch) => {
  dispatch(updateProductRequest());
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });
    if (!response.ok) {
      throw new Error("Failed to update product");
    }
    const data = await response.json();
    dispatch(updateProductSuccess(data));
  } catch (error) {
    dispatch(updateProductFailure(error.message));
  }
};

export const deleteProduct = (id) => async (dispatch) => {
  dispatch(deleteProductRequest());
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Failed to delete product");
    }
    dispatch(deleteProductSuccess(id));
  } catch (error) {
    dispatch(deleteProductFailure(error.message));
  }
};

