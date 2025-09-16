import { createContext, useContext, useEffect, useReducer } from "react";
import axios from "axios";
import reducer from "../reducer/ProductReducer";

const AppContext = createContext();

const API = "https://api.pujakaitem.com/api/products";

const initialState = {
  isLoading: false,
  isError: false,
  products: [],
  featureProducts: [],
  isSingleLoading: false,
  singleProduct: {},
};

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const getProducts = async (url) => {
    dispatch({ type: "SET_LOADING" });
    try {
      const res = await axios.get(url);
      const products = await res.data;
      dispatch({ type: "SET_API_DATA", payload: products });
    } catch (error) {
      dispatch({ type: "API_ERROR" });
    }
  };

  // my 2nd api call for single product

  const getSingleProduct = async (url) => {
    dispatch({ type: "SET_SINGLE_LOADING" });
    try {
      const res = await axios.get(url);
      const singleProduct = await res.data;
      const mockProduct = {
        id: "iphone16",
        name: "iPhone 16",
        company: "Apple",
        price: 149999,
        description: "This data is mock. The iPhone 16 is a smartphone designed, developed, and marketed by Apple Inc. It features a sleek design, advanced camera system, and powerful performance with the latest A-series chip. The device runs on iOS, offering a seamless user experience with access to the App Store and various Apple services.",
        category: "Electronics",
        stock: 12,
        stars: 4.2,
        reviews: 120000,
        colors:["#f357dcff", "#000000", "#CDD0D0"],
        image: [
          { url: "https://rukminim2.flixcart.com/image/704/844/xif0q/mobile/o/8/z/-original-imah4jykj39bgzsh.jpeg?q=90&crop=false" },
          { url: "https://electronicparadise.in/cdn/shop/files/Apple_iPhone_16_128GB_-_Pink_3.webp?v=1729159309&width=1214" },
          { url: "https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/t/n/s/-original-imah4jyfrrhgvyht.jpeg?q=70&crop=false" },
        ],
      };
      dispatch({ type: "SET_SINGLE_PRODUCT", payload:mockProduct });
    } catch (error) {
      dispatch({ type: "SET_SINGLE_ERROR" });
    }
  };

  useEffect(() => {
    getProducts(API);
  }, []);

  return (
    <AppContext.Provider value={{ ...state, getSingleProduct }}>
      {children}
    </AppContext.Provider>
  );
};

// custom hooks
const useProductContext = () => {
  return useContext(AppContext);
};

export { AppProvider, AppContext, useProductContext };
