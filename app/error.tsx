"use client";
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <main className="message"><p className="eyebrow">A LITTLE MIX-UP</p><h1>We hit a snag.</h1><p>Please try again in a moment.</p><button className="button" onClick={() => reset()}>Try again</button></main>; }
