"use client"

import {
	Calendar,
	ShoppingCart,
	Users,
	ArrowLeftRight,
	MapPin,
	CreditCard,
	Home,
} from "lucide-react"

import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

// Menu items for navigation
const menuItems = [
	{
		title: "Dashboard",
		url: "/",
		icon: Home,
		description: "Panel de control",
	},
	{
		title: "Navegación de Ventas",
		url: "/ventas",
		icon: ShoppingCart,
		description: "Vouchers, crear venta, recepciones",
	},
	{
		title: "Gestión de Participantes",
		url: "/participantes",
		icon: Users,
		description: "Datos de viajeros, confirmaciones",
	},
	{
		title: "Panel de Tours/Eventos",
		url: "/tours",
		icon: Calendar,
		description: "Programación, guías, conductores",
	},
	{
		title: "Traspasos",
		url: "/traspasos",
		icon: ArrowLeftRight,
		description: "Recepción y envío entre empresas",
	},
	{
		title: "Creación de Tours",
		url: "/crear-tours",
		icon: MapPin,
		description: "Nuevos paquetes y excursiones",
	},
	// {
	// 	title: "Gestión de Pagos",
	// 	url: "/pagos",
	// 	icon: CreditCard,
	// 	description: "Control de caja",
	// },
]

export function AppSidebar() {
	const pathname = usePathname()

	return (
		<Sidebar className="border-r border-gray-200">
			<SidebarHeader className="border-b border-gray-200 p-4">
				<div className="flex items-center space-x-3">
					<Image src="/logo.svg" alt="Logo" width={27} height={48} className="h-12 w-auto" />
					<div>
						<h2 className="text-lg font-bold text-black">TurismoChileTours</h2>
						<p className="text-sm text-gray-500">Sistema de Gestión</p>
					</div>
				</div>
			</SidebarHeader>

			<SidebarContent className="px-2 py-4">
				<SidebarGroup>
					<SidebarGroupContent>
						<SidebarMenu>
							{menuItems.map((item) => (
								<SidebarMenuItem key={item.title}>
									<SidebarMenuButton
										asChild
										className="h-fit w-full rounded-lg py-1 transition-colors hover:bg-[#FF6600]/10"
										isActive={item.url === pathname}
									>
										<a
											href={item.url}
											className="flex items-center space-x-3 p-3 text-black hover:text-[#FF6600]"
										>
											<item.icon className="h-5 w-5" />
											<div className="min-w-0 flex-1">
												<div className="text-sm font-medium">{item.title}</div>
												{item.description && (
													<div className="mt-0.5 truncate text-xs text-gray-500">
														{item.description}
													</div>
												)}
											</div>
										</a>
									</SidebarMenuButton>
								</SidebarMenuItem>
							))}
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
			</SidebarContent>

			<SidebarFooter className="border-t border-gray-200 p-4">
				<div className="text-center text-xs text-gray-500">
					© 2025 TurismoChileTours
					<br />
					Sistema de Gestión v1.0
				</div>
			</SidebarFooter>
		</Sidebar>
	)
}
