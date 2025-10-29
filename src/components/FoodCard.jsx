function FoodCard(props) {

  console.log(props)
  return (
    <div className="food-card">
      <h2>type:{props.dishType}</h2>
      <h3>name: {props.dishName}</h3>
    </div>
  );
}
export default FoodCard;




// function foodCard(dishType, dishName) {
//   //...
// }


// foodCard("Starter", "Salad")