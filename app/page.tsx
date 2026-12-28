/**
 * The supplied original design is served as-is from /public/noir-original.html.
 * Keeping it intact avoids accidental changes to its custom animation, typography,
 * layout and styling while the backend is developed alongside it.
 */
export default function Home() {
  return <main style={{ width: '100%', height: '100dvh', overflow: 'hidden' }}>
    <iframe
      title="Noir & Co — Midnight Fudge"
      src="/noir-original.html"
      style={{ display: 'block', width: '100%', height: '100%', border: 0 }}
      allow="autoplay; fullscreen"
    />
  </main>;
}
