export default function Cart({cart, removeFromCart, totalAmt}) {
 return (
  <div>
   <h2>Cart</h2>
   {cart.map((product, index) => (
    <div key={index}>
     <h4>{product.name}</h4>
     <p>{product.price}</p>
     <button onClick={() => removeFromCart(index)}>Remove</button>
    </div>
   ))}
   <h3>Total Amount: {totalAmt}</h3>
  </div>
 )
}