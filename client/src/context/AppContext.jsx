import { createContext, useContext, useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import { toast } from "react-hot-toast";
import axios from "axios";

//helps to send cookies in the api requests
axios.defaults.withCredentials = true;
//base url for all api calls i.e., our backend url
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

//used to create context
export const AppContext = createContext();


//fun helps to provide context for children
export const AppContextProvider = ({children})=>{
    //creating states to pass on to any components ₹

    const currency = import.meta.env.VITE_CURRENCY;
    const navigate=useNavigate();
    const [user,setUser]=useState(null);
    const [isSeller,setIsSeller]=useState(false);
    const [showUserLogin,setShowUserLogin]=useState(false);
    const [products,setProducts]=useState([]);
    const [cartItems,setCartItems]=useState({});
    const [searchQuery, setSearchQuery] = useState({});

    //function to fetch seller status
    const fetchSeller = async ()=>{
        try {
            const {data}=await axios.get('/api/seller/is-auth');
            if(data.success){
                setIsSeller(true);
            }
            else{
                setIsSeller(false);
            }
        } catch (error) {
            setIsSeller(false);
        }
    }

    //function to fetch user status
    const fetchUser = async () => {
        try {
            const {data}=await axios.get('/api/user/is-auth')
            if(data.success){
                setUser(data.user);
                setCartItems(data.user.cartItems);
            }
        } catch (error) {
            setUser(null)
        }
    }

    // Function to fetch products (dummy data in this case)
    const fetchProducts = async () => {
        try {
           const {data}=await axios.get('/api/product/list');
           if(data.success){
             setProducts(data.products);
           } 
           else{
             toast.error(data.message)
           }
        } catch (error) {
            toast.error(error.message)
        }
    }

    //Add products to cart
    const addToCart = (itemId)=>{
        let cartData=structuredClone(cartItems);
        if(cartData[itemId]){
            cartData[itemId] += 1; 
        }
        else{
            cartData[itemId] = 1;
        }
        setCartItems(cartData);
        toast.success("Added to Cart");
    }

    //Update cart item Quantity
    const updateCartItem = (itemId, quantity) => {  
        let cartData = structuredClone(cartItems);
        cartData[itemId] = quantity; 
        setCartItems(cartData);
        toast.success("Cart Updated");
    }

    //remove item from cart
    const removeCartItem = (itemId) => {
        let cartData = structuredClone(cartItems);
        if(cartData[itemId]){
            cartData[itemId] -= 1;
            if(cartData[itemId] == 0){
                delete cartData[itemId];
            }
        } 
        toast.success("Removed from Cart");
        setCartItems(cartData);
    }    

    //Get total count of items in cart
    const getCartCount = ()=>{
        let totalCount = 0;
        for(const item in cartItems){
            totalCount += cartItems[item];
        }
        return totalCount;
    }

    //Get total amount of items in cart
    const getCartAmount = () => {
        let totalAmount = 0;
        for(const item in cartItems){
            const product = products.find((product) => product._id === item);
            if(cartItems[item]>0){
                totalAmount += product.offerPrice * cartItems[item];
            }
        }

        return Math.floor(totalAmount * 100) / 100; // Round to 2 decimal places
    }

    useEffect(()=>{
        fetchUser();
        fetchSeller();
        fetchProducts();
    },[])

    useEffect(()=>{
        const updateCart = async () => {
            try {
               const {data}=await axios.post('/api/cart/update',{cartItems}) 
               if(!data.success){
                toast.error(data.message);
               }
            } catch (error) {
               toast.error(error.message); 
            }
        }
        if(user){
            updateCart()
        }
    },[cartItems])

    const value={navigate,user,setUser,isSeller,setIsSeller,showUserLogin,setShowUserLogin,products,currency,addToCart,updateCartItem,removeCartItem,cartItems,setCartItems,searchQuery, setSearchQuery,getCartCount,getCartAmount,axios,fetchProducts};

    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}

//fun to use this context in any component 
export const useAppContext =()=>{
    return useContext(AppContext)
}