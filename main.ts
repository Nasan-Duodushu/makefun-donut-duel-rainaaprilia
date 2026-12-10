// Donut Duel: Recipes Go Head to Head — one complete donut recipe a
// beginner can actually cook tonight, written to /output/entry.txt.
// Judge: head baker, pairwise. Rubric in order: completeness (exact
// amounts, timed steps, topping/glaze) → method really works → beginner
// clarity → topping match → flavour and appeal. Gate: 1-1000 chars.
// Craft angle: BAKED, not fried — no hot-oil danger for a first timer,
// and apple cider gives a real flavour spine instead of plain sugar.
// Two finishes (cinnamon sugar + maple glaze) so the donut is dressed
// two ways. Every amount exact, every time and temperature stated.
// (A different recipe from the earlier 1 kg high-protein fried entry:
// different dough, different method, different toppings.)
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = [
  "Apple-Cider Baked Donuts (makes 12).",
  "Dough: 250g plain flour, 150g caster sugar, 2 tsp baking powder, 1/2 tsp bicarbonate of soda, 1 tsp ground cinnamon, 1/2 tsp fine salt, 2 eggs, 180ml apple cider reduced from 360ml, 80ml milk, 60g melted butter, 1 tsp vanilla extract.",
  "Method: whisk the dry ingredients in one bowl and the wet in another. Pour wet into dry and fold until just combined, about 20 seconds; lumps are fine. Pipe or spoon into a greased 12-hole donut pan. Bake 12 minutes at 190C until the tops spring back. Cool 5 minutes in the pan, then turn out onto a rack.",
  "Finish 1, cinnamon sugar: toss the warm donuts in 100g caster sugar mixed with 2 tsp cinnamon.",
  "Finish 2, maple glaze: whisk 120g icing sugar with 3 tbsp maple syrup and 1 tbsp milk until smooth, dip the tops and leave 10 minutes to set.",
  "Tips: reduce the cider first or the crumb turns soggy. Do not overmix or the donuts go tough. Glaze while warm so it sticks.",
].join(" ");

function validate(recipe: string): void {
  const chars = Array.from(recipe).length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`recipe is ${chars} chars, must be 1-1000`);
  }
  if (!recipe.trim()) {
    throw new Error("recipe must not be only whitespace");
  }
  for (const must of ["190C", "12 minutes", "cinnamon", "maple"]) {
    if (!recipe.includes(must)) {
      throw new Error(`recipe is missing ${must}`);
    }
  }
  // A recipe a beginner can cook from must name its yield and its pan.
  if (!/makes 12/.test(recipe) || !/12-hole donut pan/.test(recipe)) {
    throw new Error("recipe must state its yield and its pan");
  }
}

validate(RECIPE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote ${Array.from(RECIPE).length} chars to /output/entry.txt`);
