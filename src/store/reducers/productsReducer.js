import {
  ADD_PRODUCT,
  UPDATE_PRODUCT,
  DELETE_PRODUCT
} from "../actionTypes";

const initialState = {
  items: [
    {
      id: 1,
      title: "Kingston Fury 16GB DDR4",
      description: "ОЗУ 3200MHz для игровых и рабочих сборок",
      price: 49,
      category: "ram"
    },
    {
      id: 2,
      title: "RTX 4060 8GB",
      description: "Видеокарта для Full HD гейминга",
      price: 329,
      category: "gpu"
    },
    {
      id: 3,
      title: "ASUS VivoBook 15",
      description: "Ноутбук для учебы и офисных задач",
      price: 699,
      category: "laptop"
    },
    {
      id: 4,
      title: "Corsair Vengeance 32GB DDR5",
      description: "Оперативная память для новых платформ",
      price: 119,
      category: "ram"
    }
  ]
};

export function productsReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_PRODUCT:
      return {
        ...state,
        items: [...state.items, action.payload]
      };
    case UPDATE_PRODUCT:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id ? action.payload : item
        )
      };
    case DELETE_PRODUCT:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload)
      };
    default:
      return state;
  }
}
