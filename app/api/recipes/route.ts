type Ingredient = { name: string; expiring?: boolean };
type Recipe = {
  title: string;
  time: string;
  description: string;
  ingredients: string[];
  steps: string[];
  score: number;
};

const ideas = [
  { title: "Garden skillet eggs", time: "15 min", description: "A quick, cozy skillet for vegetables that need using.", keys: ["egg", "spinach", "tomato", "onion", "pepper"], steps: ["Chop the vegetables that need using first.", "Soften them in a lightly oiled pan and season.", "Add eggs, cover, and cook until set."] },
  { title: "Creamy greens on toast", time: "12 min", description: "Crisp toast topped with creamy produce and greens.", keys: ["avocado", "spinach", "bread", "toast", "feta", "cheese"], steps: ["Toast bread until crisp.", "Mash avocado or soft cheese with salt and pepper.", "Top with wilted greens and any remaining cheese."] },
  { title: "Roasted vegetable bowl", time: "25 min", description: "Turn odds and ends into a warm, flexible bowl.", keys: ["potato", "carrot", "broccoli", "pepper", "zucchini", "courgette"], steps: ["Chop vegetables into bite sized pieces.", "Toss with oil, salt, and pepper, then roast until tender.", "Serve over any cooked grain or bread you have."] },
  { title: "Tomato cheese pasta", time: "20 min", description: "A simple sauce for ripe tomatoes and leftover cheese.", keys: ["tomato", "cheese", "onion", "spinach", "pasta"], steps: ["Cook pasta according to its package.", "Soften chopped onion and tomatoes in a pan.", "Fold in greens and cheese, then toss with pasta."] },
  { title: "Everything-in-the-fridge omelette", time: "10 min", description: "A flexible omelette that makes small leftovers count.", keys: ["egg", "cheese", "spinach", "mushroom", "pepper", "tomato"], steps: ["Beat eggs with a pinch of salt and pepper.", "Warm chopped leftovers in a pan and pour in the eggs.", "Cook until nearly set, fold, and serve."] },
  { title: "Warm fruit and yoghurt bowl", time: "8 min", description: "A quick breakfast for fruit at its ripest.", keys: ["apple", "banana", "berry", "pear", "yogurt", "yoghurt"], steps: ["Slice ripe fruit and warm it gently in a pan.", "Add a splash of water and cook until soft.", "Spoon over yoghurt or oats if available."] },
];

export async function POST(request: Request) {
  let body: { ingredients?: Ingredient[] };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Send a valid ingredient list." }, { status: 400 });
  }

  if (!Array.isArray(body.ingredients) || body.ingredients.length === 0) {
    return Response.json({ error: "Add an ingredient first." }, { status: 400 });
  }

  const ingredients = body.ingredients.filter((item) => typeof item?.name === "string").slice(0, 100);
  if (!ingredients.length) return Response.json({ error: "Add an ingredient first." }, { status: 400 });

  const ranked: Recipe[] = ideas.map((idea) => {
    const matches = ingredients.filter((item) => idea.keys.some((key) => item.name.toLowerCase().includes(key)));
    return {
      title: idea.title,
      time: idea.time,
      description: idea.description,
      ingredients: matches.map((item) => item.name),
      steps: idea.steps,
      score: matches.length + matches.filter((item) => item.expiring).length * 2,
    };
  }).filter((recipe) => recipe.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);

  if (!ranked.length) {
    ranked.push({ title: "Your pantry fried rice", time: "15 min", description: "A flexible way to use up small portions before opening something new.", ingredients: ingredients.slice(0, 5).map((item) => item.name), steps: ["Chop the ingredients that need using soon.", "Cook them in a lightly oiled pan until tender.", "Serve with rice, pasta, toast, or another staple you have."], score: 1 });
  }

  return Response.json({ recipes: ranked.map(({ score: _score, ...recipe }) => recipe), source: "pantry-rules" });
}
