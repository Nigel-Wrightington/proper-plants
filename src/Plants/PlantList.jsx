import Plant from "./Plant";

//this will be a component function that displays the plant card layout. Including add to cart buttons
//and general details listed.

//the plants object is the prop we used to pass the  array data we imported into app.jsx.

function PlantList({ plants, addToCart }) {
  return (
    <section className="plant-list">
      <h2>Plant List</h2>
      <ul>
        {plants.map((plantItem) => {
          console.log("plant item test:", plantItem);
          return (
            <Plant
              key={plantItem.id}
              plantItem={plantItem}
              addToCart={addToCart}
            ></Plant>
          );
        })}
      </ul>
    </section>
  );
}

//NEVER FORGET TO EXPORT YOUR FUNCTIONS WHEN USING IT IN REACT IN DIFFERENT FILES.

export default PlantList;
