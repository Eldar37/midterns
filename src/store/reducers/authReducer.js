import { LOGIN, LOGOUT } from "../actionTypes";

const initialState = {
  isAuthenticated: false,
  username: null
};

export function authReducer(state = initialState, action) {
  switch (action.type) {
    case LOGIN:
      return {
        isAuthenticated: true,
        username: action.payload
      };
    case LOGOUT:
      return {
        ...initialState
      };
    default:
      return state;
  }
}
