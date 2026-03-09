import { combineReducers } from "redux";
import { productsReducer } from "./productsReducer";
import { filterReducer } from "./filterReducer";
import { authReducer } from "./authReducer";

export const rootReducer = combineReducers({
  products: productsReducer,
  filter: filterReducer,
  auth: authReducer
});
