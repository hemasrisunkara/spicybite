import Link from "next/link";
export default function NotFound() { return <main className="message"><p className="eyebrow">404 · RECIPE NOT FOUND</p><h1>That dish isn’t on the menu.</h1><p>Try another recipe or head back to the kitchen.</p><Link className="button" href="/">Back to recipes</Link></main>; }
