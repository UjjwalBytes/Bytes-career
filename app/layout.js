import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ClerkProvider } from "@clerk/nextjs";
import Header from "@/components/Header";
import { dark, shadesOfPurple } from '@clerk/themes'


export default function RootLayout({ children }) {
  return (
    <ClerkProvider
      appearance={{
    theme: dark,
  }}>
    <html lang="en"  suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {/* header */}
          <Header />
          <main className="min-h-screen ">{children}</main>
          {/* footer  */}
          <footer className="bg-neutral-900 py-12">
            <div className="container text-center text-gray-300">
              <p>created by - ujjwal kesharwani</p>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
    </ClerkProvider>
  );
}
