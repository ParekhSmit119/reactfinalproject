const initialState = {
  items: [],
  loading: false,
  error: null,
};

export default function productReducer(state = initialState, action) {
  switch (action.type) {
    case "FETCH_PRODUCTS_REQUEST":
    case "ADD_PRODUCT_REQUEST":
    case "UPDATE_PRODUCT_REQUEST":
    case "DELETE_PRODUCT_REQUEST":
      return {
        ...state,
        loading: true,
        error: null,
      };
    case "FETCH_PRODUCTS_SUCCESS":
      return {
        ...state,
        loading: false,
        items: action.payload,
      };
    case "ADD_PRODUCT_SUCCESS":
      return {
        ...state,
        loading: false,
        items: [...state.items, action.payload],
      };
    case "UPDATE_PRODUCT_SUCCESS":
      return {
        ...state,
        loading: false,
        items: state.items.map((product) =>
          product.id === action.payload.id ? action.payload : product
        ),
      };
    case "DELETE_PRODUCT_SUCCESS":
      return {
        ...state,
        loading: false,
        items: state.items.filter((product) => product.id !== action.payload),
      };
    case "FETCH_PRODUCTS_FAILURE":
    case "ADD_PRODUCT_FAILURE":
    case "UPDATE_PRODUCT_FAILURE":
    case "DELETE_PRODUCT_FAILURE":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
}

