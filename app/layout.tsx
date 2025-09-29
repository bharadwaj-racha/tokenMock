import "./globals.css";
import { Providers } from "../redux/provider";

export const metadata = {
  title: "Axiom Pulse",
  description: "Token dashboard with React Query + Redux",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
