import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "ParentEase",
  description: "Tempat tumbuh kembang si kecil jadi lebih mudah, seru, dan penuh makna."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <nav className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-40">
          <div className="container-responsive flex items-center justify-between h-14">
            <Link href="/" className="font-bold text-lg">ParentEase</Link>
            <div className="flex items-center gap-3">
              <Link href="/login" className="btn-ghost">Login</Link>
              <Link href="/signup" className="btn-primary">Sign Up</Link>
            </div>
          </div>
        </nav>
        {children}
        <footer className="border-t border-slate-200 mt-10">
          <div className="container-responsive py-6 text-sm text-slate-600">
            © {new Date().getFullYear()} ParentEase
          </div>
        </footer>
      </body>
    </html>
  );
}
