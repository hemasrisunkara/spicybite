export const recipes = [
  { id: "tomato-pasta", name: "Creamy Tomato Pasta", time: "25 min", category: "Dinner", description: "A cozy bowl of pasta with a silky tomato cream sauce, fresh basil, and parmesan." },
  { id: "avocado-toast", name: "Avocado Toast", time: "10 min", category: "Breakfast", description: "Crisp sourdough topped with smashed avocado, lemon, chili flakes, and herbs." },
  { id: "mango-smoothie", name: "Mango Smoothie", time: "5 min", category: "Drinks", description: "Ripe mango blended with yogurt and a splash of milk for a sunny refreshment." },
];
export function getRecipe(id: string) { return recipes.find((recipe) => recipe.id === id); }
