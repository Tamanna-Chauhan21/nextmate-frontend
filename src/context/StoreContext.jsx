import { createContext, useEffect,useState } from "react";
import axios from "axios";
export const StoreContext = createContext(null)

const StoreContextProvider = (props) => {
    const [food_list, setFoodList]=useState([]);
    const [cartItems, setCartItems] = useState({});
    const url="http://localhost:4000";
    const [token,setToken]= useState("");
    useEffect(() => {
   const storedToken = localStorage.getItem("token");
   if(storedToken){
      setToken(storedToken);
   }
}, []);

    const addToCart = async (itemId) => {
        if (!cartItems[itemId]) {
            setCartItems((prev) => ({ ...prev, [itemId]: 1 }))
        }
        else {
            setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }))
        }
        if (token) {
            await axios.post(url+"/api/cart/add",{itemId},{headers:{token}})
        }
    }
    
    const removeFromCart= async(itemId)=>{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
        if (token) {
            await axios.post(url+"/api/cart/remove",{itemId},{headers:{token}})
        }
    }
    const getTotalCartAmount = () => {
    let totalAmount = 0;

    for (const item in cartItems) {
        if (cartItems[item] > 0) {

            const itemInfo = food_list.find(
                (product) => product._id.toString() === item.toString()
            );

            if (itemInfo) {   // ✅ IMPORTANT CHECK
                totalAmount += itemInfo.price * cartItems[item];
            }
        }
    }

    return totalAmount;
};

useEffect(() => {
    fetchFoodList();
}, []);

useEffect(() => {
    const loadUserCart = async () => {
        if (token) {
            await loadCartData(token);
        } else {
            setCartItems({});
        }
    };

    loadUserCart();
}, [token]);


    const fetchFoodList = async () => {
    try {
        const response = await axios.get(url + "/api/nextmate/list");
        console.log(response.data); // DEBUG
        setFoodList(response.data.data || []);
    } catch (error) {
        console.error("Error fetching food list:", error);
    }
}

const loadCartData = async (token) => {
    try {
        const response = await axios.get(url + "/api/cart/get", {
            headers: { token }
        });

        setCartItems(response.data.cartData || {});
    } catch (error) {
        console.log("Error loading cart:", error);
    }
};
    const contextValue = {
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        url,
        token,
        setToken


    }
    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}
export default StoreContextProvider;