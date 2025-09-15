"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
	ShoppingCart,
	Users,
	Calendar,
	ArrowLeftRight,
	MapPin,
	TrendingUp,
	Plus,
} from "lucide-react"

export default function Home() {
	return (
		<div className="flex h-screen flex-1 bg-white">
			<AppSidebar />

			<div className="flex flex-1 flex-col overflow-hidden">
				<Navbar />
				<main className="flex-1 overflow-x-hidden overflow-y-auto bg-white p-4">
					<div className="mx-auto max-w-7xl">
						{/* Header */}
						<div className="mb-8">
							<h1 className="mb-2 text-3xl font-bold text-black">Dashboard TurismoChileTours</h1>
							<p className="text-gray-600">
								Sistema de gestión integral para operadores turísticos
							</p>
						</div>

						{/* Stats Cards */}
						<div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">
										Vouchers Activos
									</CardTitle>
									<ShoppingCart className="h-4 w-4 text-[#FF6600]" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-black">24</div>
									<p className="text-xs text-gray-500">vouchers activos</p>
								</CardContent>
							</Card>

							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">Tours Hoy</CardTitle>
									<Calendar className="h-4 w-4 text-[#FF6600]" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-black">8</div>
									<p className="text-xs text-gray-500">tours programados</p>
								</CardContent>
							</Card>

							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">Participantes</CardTitle>
									<Users className="h-4 w-4 text-[#FF6600]" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-black">156</div>
									<p className="text-xs text-gray-500">En tours activos</p>
								</CardContent>
							</Card>

							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">Ingresos Hoy</CardTitle>
									<TrendingUp className="h-4 w-4 text-[#FF6600]" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-black">$1.200.000</div>
									<p className="text-xs text-gray-500">ingresos totales</p>
								</CardContent>
							</Card>
						</div>

						{/* Quick Actions */}
						<div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
							<Card className="rounded-lg border-gray-200">
								<CardHeader>
									<CardTitle className="text-black">Acciones Rápidas</CardTitle>
									<CardDescription className="text-gray-600">
										Operaciones más frecuentes del sistema
									</CardDescription>
								</CardHeader>
								<CardContent className="space-y-4">
									<Button className="w-full justify-start rounded-lg bg-[#FF6600] text-white hover:bg-[#E55A00]">
										<Plus className="mr-2 h-4 w-4" />
										Crear Nueva Venta
									</Button>
									<Button
										variant="outline"
										className="w-full justify-start rounded-lg border-gray-200 text-black hover:bg-gray-50"
									>
										<ArrowLeftRight className="mr-2 h-4 w-4" />
										Nueva Recepción
									</Button>
									<Button
										variant="outline"
										className="w-full justify-start rounded-lg border-gray-200 text-black hover:bg-gray-50"
									>
										<MapPin className="mr-2 h-4 w-4" />
										Crear Tour/Paquete
									</Button>
								</CardContent>
							</Card>

							<Card className="rounded-lg border-gray-200">
								<CardHeader>
									<CardTitle className="text-black">Tours de Hoy</CardTitle>
									<CardDescription className="text-gray-600">
										Estado actual de excursiones programadas
									</CardDescription>
								</CardHeader>
								<CardContent>
									<div className="space-y-3">
										<div className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
											<div>
												<p className="font-medium text-black">Valle de la Luna</p>
												<p className="text-sm text-gray-500">08:00 - 18:00 • 12 pax</p>
											</div>
											<Badge className="bg-green-100 text-green-800 hover:bg-green-100">
												Confirmado
											</Badge>
										</div>
										<div className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
											<div>
												<p className="font-medium text-black">Torres del Paine</p>
												<p className="text-sm text-gray-500">09:00 - 19:00 • 8 pax</p>
											</div>
											<Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
												Pendiente
											</Badge>
										</div>
										<div className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
											<div>
												<p className="font-medium text-black">Geysers del Tatio</p>
												<p className="text-sm text-gray-500">05:00 - 16:00 • 6 pax</p>
											</div>
											<Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
												En Curso
											</Badge>
										</div>
									</div>
								</CardContent>
							</Card>
						</div>
					</div>
				</main>
			</div>
		</div>
	)
}
