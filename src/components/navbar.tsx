"use client"

import { Bell, Search, User, ChevronDown, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { SidebarTrigger } from "@/components/ui/sidebar"

export function Navbar() {
	return (
		<header className="border-b border-gray-200 bg-white px-6 py-4">
			<div className="flex items-center justify-between">
				<div className="flex items-center space-x-4">
					<SidebarTrigger className="text-gray-600 hover:text-[#FF6600]" />

					<div className="relative w-96">
						<Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
						<Input
							type="search"
							placeholder="Buscar vouchers, tours, participantes..."
							className="rounded-lg border-gray-200 pl-10 focus:border-[#FF6600] focus:ring-[#FF6600]"
						/>
					</div>
				</div>

				<div className="flex items-center space-x-4">
					{/* Notifications */}
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								variant="outline"
								className="relative size-9 rounded-lg text-gray-600 hover:text-[#FF6600]"
							>
								<Bell className="size-4.5" />
								<Badge className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#FF6600] p-0 text-xs text-white">
									3
								</Badge>
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end" className="w-80 rounded-lg border-gray-200">
							<DropdownMenuLabel className="border-b border-gray-100 py-3 text-center">
								Notificaciones
							</DropdownMenuLabel>

							<div className="divide-y-1 py-2">
								<DropdownMenuItem className="flex flex-col items-start rounded-none p-4 hover:bg-[#FF6600]/10">
									<div className="flex w-full items-center justify-between">
										<span className="text-sm font-medium text-black">Nuevo voucher creado</span>
										<span className="text-xs text-gray-500">2 min</span>
									</div>
									<span className="text-xs text-gray-600">#V-2024-001234 - Valle de la Luna</span>
								</DropdownMenuItem>
								<DropdownMenuItem className="flex flex-col items-start rounded-none p-4 hover:bg-[#FF6600]/10">
									<div className="flex w-full items-center justify-between">
										<span className="text-sm font-medium text-black">Pago pendiente</span>
										<span className="text-xs text-gray-500">15 min</span>
									</div>
									<span className="text-xs text-gray-600">Tour Torres del Paine - $150.000</span>
								</DropdownMenuItem>
								<DropdownMenuItem className="flex flex-col items-start rounded-none p-4 hover:bg-[#FF6600]/10">
									<div className="flex w-full items-center justify-between">
										<span className="text-sm font-medium text-black">Guía asignado</span>
										<span className="text-xs text-gray-500">1 hora</span>
									</div>
									<span className="text-xs text-gray-600">María González - Geysers del Tatio</span>
								</DropdownMenuItem>
							</div>
							<DropdownMenuSeparator />
							<DropdownMenuItem className="py-3 text-center text-[#FF6600] hover:bg-[#FF6600]/10">
								Ver todas las notificaciones
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>

					{/* User Menu */}
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								variant="ghost"
								className="flex items-center space-x-2 rounded-lg text-gray-600 hover:text-[#FF6600]"
							>
								<div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF6600]">
									<User className="h-4 w-4 text-white" />
								</div>
								<div className="text-left">
									<div className="text-sm font-medium text-black">Admin Usuario</div>
									<div className="text-xs text-gray-500">Administrador</div>
								</div>
								<ChevronDown className="h-4 w-4" />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end" className="w-56 rounded-lg border-gray-200">
							<DropdownMenuLabel className="font-normal">
								<div className="flex flex-col space-y-1">
									<p className="text-sm leading-none font-medium text-black">Admin Usuario</p>
									<p className="text-xs leading-none text-gray-500">admin@turismochile.cl</p>
								</div>
							</DropdownMenuLabel>
							<DropdownMenuSeparator />
							<DropdownMenuItem className="hover:bg-[#FF6600]/10">Mi Perfil</DropdownMenuItem>
							<DropdownMenuItem className="hover:bg-[#FF6600]/10">Configuración</DropdownMenuItem>
							<DropdownMenuItem className="hover:bg-[#FF6600]/10">Estadísticas</DropdownMenuItem>
							<DropdownMenuSeparator />
							<DropdownMenuItem className="text-red-600 hover:bg-red-50">
								Cerrar Sesión
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			</div>
		</header>
	)
}
