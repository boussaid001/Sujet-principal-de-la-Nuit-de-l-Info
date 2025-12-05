import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { EmergencyModeCheck } from "@/components/EmergencyModeCheck";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "StarConnect - Take Control of Your Digital Presence",
    description: "The headless CMS platform designed for influencers, celebrities, and public figures. Build your own platform, your own rules.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={cn(inter.className, "antialiased")}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <EmergencyModeCheck />
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
