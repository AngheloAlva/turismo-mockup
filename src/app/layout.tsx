import { Inter } from "next/font/google"

import { SidebarProvider } from "@/components/ui/sidebar"

import "./globals.css"

import type { Metadata } from "next"

const inter = Inter({
	subsets: ["latin"],
})

export const metadata: Metadata = {
	title: "Dashboard TurismoChileTours",
	description: "Sistema de gestión turística profesional para Chile",
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="en">
			<body className={`${inter.className} bg-white text-black antialiased`}>
				<SidebarProvider>{children}</SidebarProvider>
			</body>
		</html>
	)
}
