import {
  ADD_PRODUCT,
  UPDATE_PRODUCT,
  DELETE_PRODUCT,
  SET_CATEGORY_FILTER,
  LOGIN,
  LOGOUT
} from "./actionTypes";

export const addProduct = (product) => ({
  type: ADD_PRODUCT,
  payload: {
    ...product,
    id: Date.now() + Math.floor(Math.random() * 100000)
  }
});

export const updateProduct = (product) => ({
  type: UPDATE_PRODUCT,
  payload: product
});

export const deleteProduct = (id) => ({
  type: DELETE_PRODUCT,
  payload: id
});

export const setCategoryFilter = (category) => ({
  type: SET_CATEGORY_FILTER,
  payload: category
});

export const login = (username) => ({
  type: LOGIN,
  payload: username
});

export const logout = () => ({
  type: LOGOUT
});
