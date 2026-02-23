import { useState } from "react";
import Header from "./components/Header.jsx";
import ProductCard from "./components/ProductCard.jsx";
import ProductList from "./components/ProductList.jsx";
import Cart from "./components/Cart.jsx";
import './App.css';
export default function App(){
  const [cart,setCart] = useState([]);
  const [totalAmt,setAmt]=useState(0);
  const products = [
    {
     
      id:1,name:"Laptop",
      price:50000,
      image:"https://m.media-amazon.com/images/I/41N2Xhqv6SL._SY300_SX300_QL70_FMwebp_.jpg"

  
    },
    {
      id:2,
      name:"Mobile",
      price:20000,
      image:"https://m.media-amazon.com/images/I/610lbucItmL._AC_UY327_FMwebp_QL65_.jpg"
    },
    {
      id:3,
      name:"Tablet",
      price:30000,
      image:"https://m.media-amazon.com/images/I/71DkSicrb3L._AC_UY327_FMwebp_QL65_.jpg"
    }
  ]

  function addToCart(productToAdd) {
    setCart([...cart, productToAdd]);
    setAmt(totalAmt+productToAdd.price);
  }

  function removeFromCart(index) {
    const updateCart = cart.filter((_, i) => i !== index);
    setCart(updateCart);
    setAmt(totalAmt-cart[index].price);
  }
  
  return (
    <div>
      <Header cartCount = {cart.length}/>
      <ProductList products = {products} addToCart = {addToCart}/>
      <Cart cart={cart} removeFromCart={removeFromCart} totalAmt={totalAmt}/>
      {/* <ProductCard products={products} addToCart={addToCart}/> */}
    </div>
  )
}