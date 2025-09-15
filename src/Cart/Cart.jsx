import CartItem from "./CartItem";

export default function Cart({ cart, addToCart, removeFromCart }) {
  return (
    <section className="cart">
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Your Shopping Cart is empty.</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
