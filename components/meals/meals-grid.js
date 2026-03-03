import MealItem from "./meal-item";
import classes from "./meals-grid.module.css";

export default function MealsGrid({ meals }) {
  return (
    <ul className={classes.meals}>
      {meals.map((meal) => (
        <li key={meal.id}>
          {/* to spared all prop of mealitem */}
          <MealItem {...meal} />
        </li>
      ))}
    </ul>
  );
}
