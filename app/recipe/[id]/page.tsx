import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe, recipes } from "../../recipes";

export function generateStaticParams() { return recipes.map(({ id }) => ({ id })); }
export default function RecipePage({ params }: { params: { id: string } }) { const recipe = getRecipe(params.id); if (!recipe) notFound(); return <main className="detail"><Link className="back" href="/">← All recipes</Link><div className="detailart" aria-hidden="true">{recipe.id === "tomato-pasta" ? "🍝" : recipe.id === "avocado-toast" ? "🥑" : "🥭"}</div><p className="eyebrow">{recipe.category} · {recipe.time}</p><h1>{recipe.name}</h1><p className="detailtext">{recipe.description}</p><h2>What you’ll need</h2><ul><li>Fresh, simple ingredients</li><li>A pinch of salt and pepper</li><li>Your favorite herbs, to finish</li></ul><h2>Make it</h2><p>Prepare your ingredients, combine them with care, and season to taste. Serve fresh and enjoy!</p></main>; }
