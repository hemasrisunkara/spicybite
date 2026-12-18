import Link from "next/link";
import { recipes } from "./recipes";

export default function Home() { return <main><section className="hero"><p className="eyebrow">YOUR EVERYDAY RECIPE BOOK</p><h1>Good food starts<br/>with a little <em>inspiration.</em></h1><p>Simple, joyful recipes for whatever sounds good today.</p></section><section className="grid" aria-label="Recipes">{recipes.map((recipe, i) => <Link className="card" href={`/recipe/${recipe.id}/`} key={recipe.id}><div className={`art art${i+1}`} aria-hidden="true">{["🍝","🥑","🥭"][i]}</div><div className="cardbody"><span className="tag">{recipe.category} · {recipe.time}</span><h2>{recipe.name}</h2><p>{recipe.description}</p><span className="more">View recipe ↗</span></div></Link>)}</section></main>; }
