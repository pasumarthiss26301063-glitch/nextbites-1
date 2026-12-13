export type Recipe = {
  id: string;
  title: string;
  description: string;
  minutes: number;
  cuisine: string;
  category: string;
  image: string;
  difficulty: "Easy" | "Medium" | "Hard";
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "1",
    title: "Creamy Tuscan Pasta",
    description: "Silky garlic cream sauce, sun-dried tomatoes, spinach, and parmesan.",
    minutes: 25,
    cuisine: "Italian",
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900&q=85",
    difficulty: "Easy",
    ingredients: ["250 g pasta", "2 tbsp olive oil", "3 garlic cloves, minced", "1/2 cup sun-dried tomatoes", "2 cups fresh spinach", "3/4 cup cooking cream", "1/3 cup grated parmesan", "Salt and black pepper"],
    steps: ["Cook the pasta in salted boiling water until al dente. Reserve a little pasta water, then drain.", "Heat olive oil in a pan and sauté the garlic and sun-dried tomatoes for 2 minutes.", "Add spinach and cook until wilted, then stir in the cream and parmesan.", "Toss in the pasta. Add a splash of reserved pasta water if the sauce is too thick.", "Season with salt and pepper and serve warm."],
  },
  {
    id: "2",
    title: "Rainbow Buddha Bowl",
    description: "A colorful, feel-good bowl with avocado, crisp vegetables, and grains.",
    minutes: 20,
    cuisine: "Healthy",
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=85",
    difficulty: "Easy",
    ingredients: ["1 cup cooked quinoa or brown rice", "1 ripe avocado", "1/2 cucumber, sliced", "1 small carrot, grated", "1/2 cup red cabbage, shredded", "1/2 cup chickpeas", "1 tbsp lemon juice", "2 tbsp tahini", "Salt and pepper"],
    steps: ["Prepare the quinoa or rice according to its package instructions.", "Slice the avocado and cucumber, grate the carrot, and shred the cabbage.", "Whisk tahini with lemon juice, a little water, salt, and pepper to make a smooth dressing.", "Arrange the grains, vegetables, and chickpeas in a bowl.", "Drizzle with tahini dressing and serve."],
  },
  {
    id: "3",
    title: "Fluffy Berry Pancakes",
    description: "Golden weekend pancakes topped with fresh berries and maple syrup.",
    minutes: 15,
    cuisine: "American",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=900&q=85",
    difficulty: "Easy",
    ingredients: ["1 cup all-purpose flour", "2 tbsp sugar", "1 tsp baking powder", "1 egg", "3/4 cup milk", "2 tbsp melted butter", "1/2 cup mixed berries", "Maple syrup"],
    steps: ["Whisk flour, sugar, and baking powder in a bowl.", "In another bowl, whisk the egg, milk, and melted butter.", "Pour the wet ingredients into the dry ingredients and stir just until combined.", "Cook small portions on a lightly greased warm pan until bubbles form; flip and cook until golden.", "Top with berries and maple syrup."],
  },
  {
    id: "4",
    title: "Spicy Sesame Noodles",
    description: "A quick noodle favorite tossed in a punchy sesame-soy chili dressing.",
    minutes: 30,
    cuisine: "Asian",
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900&q=85",
    difficulty: "Medium",
    ingredients: ["200 g noodles", "2 tbsp soy sauce", "1 tbsp sesame oil", "1 tbsp peanut butter", "1 tsp chili flakes or chili crisp", "1 tsp honey", "1 garlic clove, minced", "1 spring onion, sliced", "1 tsp sesame seeds"],
    steps: ["Cook the noodles according to the package instructions, then drain.", "Whisk soy sauce, sesame oil, peanut butter, chili, honey, and garlic until smooth.", "Toss the warm noodles with the dressing until evenly coated.", "Add a spoonful of warm water if you want a looser sauce.", "Finish with spring onion and sesame seeds and serve."],
  },
  {
    id: "5",
    title: "Avocado Toast Deluxe",
    description: "Crunchy sourdough layered with creamy avocado, herbs, and chili flakes.",
    minutes: 10,
    cuisine: "Modern",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900&q=85",
    difficulty: "Easy",
    ingredients: ["2 slices sourdough bread", "1 ripe avocado", "1 tsp lemon juice", "A pinch of salt and black pepper", "1 tbsp chopped fresh herbs", "1/4 tsp chili flakes", "1 tsp olive oil"],
    steps: ["Toast the sourdough slices until crisp and golden.", "Mash the avocado with lemon juice, salt, and black pepper.", "Spread the avocado mixture over the toast.", "Top with chopped herbs and chili flakes.", "Finish with a light drizzle of olive oil and enjoy immediately."],
  },
  {
    id: "6",
    title: "Fresh Garden Pizza",
    description: "A crisp homemade base loaded with vegetables, basil, and melty cheese.",
    minutes: 35,
    cuisine: "Italian",
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900&q=85",
    difficulty: "Medium",
    ingredients: ["1 ready-made pizza base", "1/3 cup pizza sauce", "1 cup shredded mozzarella", "1/2 bell pepper, sliced", "1/4 red onion, sliced", "1/2 cup mushrooms, sliced", "A handful of fresh basil", "1 tsp olive oil"],
    steps: ["Preheat the oven to 220°C (425°F).", "Place the pizza base on a baking tray and spread the pizza sauce evenly.", "Add mozzarella, bell pepper, onion, and mushrooms.", "Bake for 10–15 minutes, or until the crust is crisp and the cheese has melted.", "Top with fresh basil and a drizzle of olive oil before slicing."],
  },
];

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}
