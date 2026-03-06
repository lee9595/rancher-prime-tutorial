import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Rancher Prime Tutorial Hub",
    description: "Interactive tutorial hub for SUSE Rancher Prime",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ko" suppressHydrationWarning>
            <body className="antialiased overflow-hidden">
                {children}
            </body>
        </html>
    );
}
