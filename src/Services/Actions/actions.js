import { ADD_TO_CART } from "../constants";

export const addToCart = (itemData) => {
  console.log("Action: ", itemData);
  return {
    type: ADD_TO_CART,
    data: itemData,
  };
};
