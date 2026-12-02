"use client";

export default function GlobalError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <html lang="id">
      <body>
        <main style={{ padding: 32, fontFamily: "sans-serif" }}>
          <h1>Plot twist: ada yang salah.</h1>
          <p>Muat ulang halaman untuk mencoba lagi.</p>
          <button onClick={() => retry()}>Coba lagi</button>
        </main>
      </body>
    </html>
  );
}
