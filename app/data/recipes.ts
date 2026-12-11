export type Recipe = {
  id: string;
  title: string;
  description: string;
  minutes: number;
  cuisine: string;
  category: string;
  image: string;
  difficulty: "Easy" | "Medium" | "Hard";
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
  },
];
