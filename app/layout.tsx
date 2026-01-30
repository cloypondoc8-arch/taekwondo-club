import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Your Taekwondo Club",
  description: "Official website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-white">
        <header className="border-b border-white/10">
          <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
            <Link href="/" className="font-bold text-lg">
              Your Taekwondo Club
            </Link>

            <div className="flex gap-4 text-sm text-white/80">
              <Link className="hover:text-white" href="/schedule">
                Schedule
              </Link>
              <Link className="hover:text-white" href="/coaches">
                Coaches
              </Link>
              <Link className="hover:text-white" href="/membership">
                Membership
              </Link>
              <Link className="hover:text-white" href="/contact">
                Contact
              </Link>
            </div>
          </nav>
        </header>

        <main className="mx-auto max-w-5xl p-4">{children}</main>

        <footer className="border-t border-white/10">
          <div className="mx-auto max-w-5xl p-4 text-sm text-white/60">
            © {new Date().getFullYear()} Your Taekwondo Club
          </div>
        </footer>
      </body>
    </html>
  );
}
