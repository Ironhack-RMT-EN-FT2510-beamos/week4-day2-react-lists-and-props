import FoodCard from "./FoodCard"
import FoodHeader from "./FoodHeader"

function FoodMenu() {
  return (
    <div>
      
      <FoodHeader />

      <FoodCard dishType="Starter" dishName="Salad"/>
      <FoodCard dishType="Main dish" dishName="Steak with potatoes"/>
      <FoodCard dishType="Dessert" dishName="Pumpkin Pie"/>

      {/* <div className="food-card">
        <h2>Main dish</h2>
        <h3>Steak with potatoes</h3>
      </div>

      <div className="food-card">
        <h2>Dessert</h2>
        <h3>Pumpkin Pie</h3>
      </div> */}

    </div>
  )
}
export default FoodMenu