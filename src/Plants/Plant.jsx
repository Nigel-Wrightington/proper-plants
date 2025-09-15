//create a function that displays plants and an add to cart button

export default function Plant({ plantItem, addToCart }) {
  return (
    <li>
      <figure className="iconPic">{plantItem?.image}</figure>
      <h3>{plantItem?.name}</h3>
      <button onClick={() => addToCart(plantItem)}>Add To Cart</button>
    </li>
  );
}
