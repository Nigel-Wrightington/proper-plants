//import everything needed up here**

import PLANTS from "./data.js";
import PlantList from "./Plants/PlantList";
import Plant from "./Plants/Plant";
import Cart from "./Cart/Cart.jsx";
import CartItem from "./Cart/CartItem.jsx";
import { useState } from "react";

export default function App() {
  //in order to pass down the prop for cart items logic, we have to create a prop and drill it down
  const [cart, setCart] = useState([]);

  console.log("cart", cart);

  //if plant exists in cart, add 1 to quantity
  //otherwise - add it to cart with value of 1
  //uses map and spread update to avoid mutating state directly

  const addToCart = (plant) => {
    const itemExist = cart.find((item) => item.id === plant.id);
    if (itemExist) {
      setCart(
        cart.map((item) =>
          item.id === plant.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      const item = { ...plant, quantity: 1 };
      setCart([...cart, item]);
    }
  };

  // decrement quantity by 1, then remove any items whose quantity is <= 0
  // use .map and .filter for immutable state update
  const removeFromCart = (itemToRemove) => {
    setCart(
      cart
        .map((item) => {
          //find the item inside the cart by it id
          if (item.id === itemToRemove.id) {
            //when its found, decrement quantity by 1
            return { ...item, quantity: item.quantity - 1 };
          } else {
            return item;
          }
        })
        //runs through and creates a new array with all items whose value is not 0.
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <>
      <h1>Proper Plants</h1>

      <main>
        <ul>
          {/* THIS WILL ALLOW US ACCESS TO THE DATA WE IMPORTED. THIS IS HOW WE PASS IT DOWN AS A PROP. */}
          <PlantList plants={PLANTS} addToCart={addToCart}></PlantList>
        </ul>

        <section>
          <Cart
            className="cart-css"
            cart={cart}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
          />
        </section>
      </main>
    </>
  );
}
