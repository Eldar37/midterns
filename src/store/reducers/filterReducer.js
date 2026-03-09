import { SET_CATEGORY_FILTER } from "../actionTypes";

const initialState = {
  activeCategory: "all"
};

export function filterReducer(state = initialState, action) {
  switch (action.type) {
    case SET_CATEGORY_FILTER:
      return {
        ...state,
        activeCategory: action.payload
      };
    default:
      return state;
  }
}
