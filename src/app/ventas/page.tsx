"use client"

import { useState, useMemo } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog"
import {
	Plus,
	Search,
	Filter,
	Eye,
	Edit,
	Download,
	Calendar,
	User,
	MapPin,
	CreditCard,
	ArrowUpDown,
	ShoppingCart,
	CheckCircle,
	Clock,
	DollarSign,
} from "lucide-react"
import { Separator } from "@/components/ui/separator"

// Data fake para vouchers
const vouchers = [
	{
		id: "V-2024-001234",
		tour: "Valle de la Luna",
		cliente: "Juan Pérez",
		fecha: "2024-01-15",
		pax: 2,
		monto: 80000,
		estado: "Confirmado",
		vendedor: "María González",
		canal: "Físico",
	},
	{
		id: "V-2024-001235",
		tour: "Torres del Paine",
		cliente: "Ana Silva",
		fecha: "2024-01-16",
		pax: 4,
		monto: 220000,
		estado: "Pendiente",
		vendedor: "Carlos Rojas",
		canal: "Operador",
	},
	{
		id: "V-2024-001236",
		tour: "Geysers del Tatio",
		cliente: "Pedro Martínez",
		fecha: "2024-01-17",
		pax: 3,
		monto: 150000,
		estado: "Pagado",
		vendedor: "Laura Fernández",
		canal: "Físico",
	},
	{
		id: "V-2024-001237",
		tour: "Salar de Uyuni",
		cliente: "Carmen López",
		fecha: "2024-01-18",
		pax: 2,
		monto: 180000,
		estado: "Cancelado",
		vendedor: "Diego Torres",
		canal: "Operador",
	},
	{
		id: "V-2024-001238",
		tour: "Glaciar Grey",
		cliente: "Roberto Kim",
		fecha: "2024-01-19",
		pax: 6,
		monto: 320000,
		estado: "Confirmado",
		vendedor: "Patricia Morales",
		canal: "Físico",
	},
]

function getEstadoBadge(estado: string) {
	switch (estado) {
		case "Confirmado":
			return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Confirmado</Badge>
		case "Pendiente":
			return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pendiente</Badge>
		case "Pagado":
			return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Pagado</Badge>
		case "Cancelado":
			return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Cancelado</Badge>
		default:
			return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">{estado}</Badge>
	}
}

export default function VentasPage() {
	const [searchTerm, setSearchTerm] = useState("")
	const [statusFilter, setStatusFilter] = useState("all")
	const [canalFilter, setCanalFilter] = useState("all")

	// Estado para el formulario de nueva venta
	const [canalVenta, setCanalVenta] = useState("")
	const [tourSeleccionado, setTourSeleccionado] = useState("")
	const [cantidadAdultos, setCantidadAdultos] = useState("")
	const [cantidadAdultosMayor, setCantidadAdultosMayor] = useState("")
	const [cantidadNinos, setCantidadNinos] = useState("")

	// Data fake para vendedores y operadores
	const vendedores = [
		"María González",
		"Carlos Rojas",
		"Laura Fernández",
		"Patricia Morales",
		"Diego Torres",
	]
	const operadores = [
		"TurismoChile Express",
		"Andes Adventures",
		"Patagonia Tours",
		"Desert Explorers",
		"Mountain Trips",
	]

	// Precios fake de tours (precio base adulto, entrada)
	const preciosTours = {
		"valle-luna": { precio: 80000, entrada: 5000 },
		"torres-paine": { precio: 220000, entrada: 15000 },
		"geysers-tatio": { precio: 150000, entrada: 8000 },
		"salar-uyuni": { precio: 180000, entrada: 0 },
	}

	// Calcular precio total estimado
	const calcularPrecioTotal = () => {
		if (!tourSeleccionado) return { subtotal: 0, entradas: 0, total: 0 }

		const precios = preciosTours[tourSeleccionado as keyof typeof preciosTours]
		if (!precios) return { subtotal: 0, entradas: 0, total: 0 }

		const adultos = parseInt(cantidadAdultos) || 0
		const adultosMayor = parseInt(cantidadAdultosMayor) || 0
		const ninos = parseInt(cantidadNinos) || 0

		const totalPasajeros = adultos + adultosMayor + ninos
		const subtotal = totalPasajeros * precios.precio
		const entradas = totalPasajeros * precios.entrada
		const total = subtotal + entradas

		return { subtotal, entradas, total }
	}

	const precioCalculado = calcularPrecioTotal()

	// Filtrar vouchers basado en los filtros activos
	const filteredVouchers = useMemo(() => {
		return vouchers.filter((voucher) => {
			const matchesSearch =
				voucher.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
				voucher.tour.toLowerCase().includes(searchTerm.toLowerCase()) ||
				voucher.id.toLowerCase().includes(searchTerm.toLowerCase())

			const matchesStatus = statusFilter === "all" || voucher.estado === statusFilter
			const matchesCanal = canalFilter === "all" || voucher.canal === canalFilter

			return matchesSearch && matchesStatus && matchesCanal
		})
	}, [searchTerm, statusFilter, canalFilter])

	// Stats calculadas basadas en los vouchers filtrados
	const filteredStats = useMemo(() => {
		const confirmados = filteredVouchers.filter((v) => v.estado === "Confirmado").length
		const pendientes = filteredVouchers.filter((v) => v.estado === "Pendiente").length
		const montoTotal = filteredVouchers.reduce((sum, v) => sum + v.monto, 0)

		return {
			total: filteredVouchers.length,
			confirmados,
			pendientes,
			montoTotal,
		}
	}, [filteredVouchers])

	return (
		<div className="flex h-screen flex-1 bg-white">
			<AppSidebar />
			<div className="flex flex-1 flex-col overflow-hidden">
				<Navbar />

				<main className="flex-1 overflow-x-hidden overflow-y-auto bg-white p-6">
					<div className="mx-auto max-w-7xl">
						<div className="mb-6">
							<h1 className="mb-2 text-3xl font-bold text-black">Navegación de Ventas</h1>
							<p className="text-gray-600">Gestión completa de vouchers, ventas y recepciones</p>
						</div>

						{/* Stats Cards */}
						<div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">
										Total Vouchers
									</CardTitle>
									<ShoppingCart className="h-4 w-4 text-[#FF6600]" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-black">{filteredStats.total}</div>
									<p className="text-xs text-gray-500">vouchers mostrados</p>
								</CardContent>
							</Card>

							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">Confirmados</CardTitle>
									<CheckCircle className="h-4 w-4 text-green-600" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-green-600">
										{filteredStats.confirmados}
									</div>
									<p className="text-xs text-gray-500">vouchers confirmados</p>
								</CardContent>
							</Card>

							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">Pendientes</CardTitle>
									<Clock className="h-4 w-4 text-yellow-600" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-yellow-600">
										{filteredStats.pendientes}
									</div>
									<p className="text-xs text-gray-500">vouchers pendientes</p>
								</CardContent>
							</Card>

							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">Monto Total</CardTitle>
									<DollarSign className="h-4 w-4 text-[#FF6600]" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-[#FF6600]">
										${filteredStats.montoTotal.toLocaleString()}
									</div>
									<p className="text-xs text-gray-500">valor filtrado</p>
								</CardContent>
							</Card>
						</div>

						{/* Actions and Filters */}
						<div className="mb-6 flex flex-col gap-4 sm:flex-row">
							<div className="flex gap-2">
								<Dialog>
									<DialogTrigger asChild>
										<Button className="rounded-lg bg-[#FF6600] text-white hover:bg-[#E55A00]">
											<Plus className="mr-2 h-4 w-4" />
											Crear Venta
										</Button>
									</DialogTrigger>
									<DialogContent className="max-w-3xl rounded-lg">
										<DialogHeader>
											<DialogTitle className="text-black">Crear Nueva Venta</DialogTitle>
											<DialogDescription className="text-gray-600">
												Registrar una nueva venta en el sistema
											</DialogDescription>
										</DialogHeader>
										<div className="space-y-6 py-4">
											{/* Sección 1: Datos Básicos */}
											<div className="space-y-4">
												<h3 className="text-lg font-medium text-black">Datos Básicos</h3>
												<div className="grid grid-cols-2 gap-4">
													<div className="space-y-2">
														<label className="text-sm font-medium text-black">Canal de Venta</label>
														<Select value={canalVenta} onValueChange={setCanalVenta}>
															<SelectTrigger className="w-full rounded-lg">
																<SelectValue placeholder="Seleccionar canal" />
															</SelectTrigger>
															<SelectContent>
																<SelectItem value="fisico">Físico</SelectItem>
																<SelectItem value="operador">Operador</SelectItem>
															</SelectContent>
														</Select>
													</div>
													<div className="space-y-2">
														<label className="text-sm font-medium text-black">Tipo de Venta</label>
														<Select>
															<SelectTrigger className="w-full rounded-lg">
																<SelectValue placeholder="Tipo de venta" />
															</SelectTrigger>
															<SelectContent>
																<SelectItem value="regular">Regular</SelectItem>
																<SelectItem value="privado">Privado</SelectItem>
															</SelectContent>
														</Select>
													</div>
													{canalVenta && (
														<div className="col-span-2 space-y-2">
															<label className="text-sm font-medium text-black">
																{canalVenta === "fisico" ? "Vendedor" : "Operador"}
															</label>
															<Select>
																<SelectTrigger className="w-full rounded-lg">
																	<SelectValue
																		placeholder={`Seleccionar ${canalVenta === "fisico" ? "vendedor" : "operador"}`}
																	/>
																</SelectTrigger>
																<SelectContent>
																	{canalVenta === "fisico"
																		? vendedores.map((vendedor) => (
																				<SelectItem key={vendedor} value={vendedor}>
																					{vendedor}
																				</SelectItem>
																			))
																		: operadores.map((operador) => (
																				<SelectItem key={operador} value={operador}>
																					{operador}
																				</SelectItem>
																			))}
																</SelectContent>
															</Select>
														</div>
													)}
												</div>
											</div>

											<Separator />

											{/* Sección 2: Detalle de Evento */}
											<div className="space-y-4">
												<h3 className="text-lg font-medium text-black">Detalle de Evento</h3>
												<div className="grid grid-cols-2 gap-4">
													<div className="space-y-2">
														<label className="text-sm font-medium text-black">
															Fecha de Evento
														</label>
														<Input type="date" className="w-full rounded-lg" />
													</div>
													<div className="space-y-2">
														<label className="text-sm font-medium text-black">Tour/Evento</label>
														<Select value={tourSeleccionado} onValueChange={setTourSeleccionado}>
															<SelectTrigger className="w-full rounded-lg">
																<SelectValue placeholder="Seleccionar tour" />
															</SelectTrigger>
															<SelectContent>
																<SelectItem value="valle-luna">Valle de la Luna</SelectItem>
																<SelectItem value="torres-paine">Torres del Paine</SelectItem>
																<SelectItem value="geysers-tatio">Geysers del Tatio</SelectItem>
																<SelectItem value="salar-uyuni">Salar de Uyuni</SelectItem>
															</SelectContent>
														</Select>
													</div>
												</div>

												{/* Cantidad de Pasajeros */}
												<div className="space-y-3">
													<label className="text-sm font-medium text-black">
														Cantidad de Pasajeros
													</label>
													<div className="grid grid-cols-3 gap-4">
														<div className="space-y-2">
															<label className="text-xs text-gray-600">Adultos</label>
															<Input
																type="number"
																placeholder="0"
																value={cantidadAdultos}
																onChange={(e) => setCantidadAdultos(e.target.value)}
																className="w-full rounded-lg"
															/>
														</div>
														<div className="space-y-2">
															<label className="text-xs text-gray-600">Adulto Mayor</label>
															<Input
																type="number"
																placeholder="0"
																value={cantidadAdultosMayor}
																onChange={(e) => setCantidadAdultosMayor(e.target.value)}
																className="w-full rounded-lg"
															/>
														</div>
														<div className="space-y-2">
															<label className="text-xs text-gray-600">Niños</label>
															<Input
																type="number"
																placeholder="0"
																value={cantidadNinos}
																onChange={(e) => setCantidadNinos(e.target.value)}
																className="w-full rounded-lg"
															/>
														</div>
													</div>
												</div>

												{/* Simulación de Precios */}
												{tourSeleccionado &&
													(cantidadAdultos || cantidadAdultosMayor || cantidadNinos) && (
														<div className="space-y-3 rounded-lg bg-gray-50 p-4">
															<h4 className="text-sm font-medium text-black">
																Simulación de Precio
															</h4>
															<div className="grid grid-cols-3 gap-4 text-sm">
																<div>
																	<p className="text-gray-600">Precio Tour</p>
																	<p className="font-medium text-black">
																		${precioCalculado.subtotal.toLocaleString()}
																	</p>
																</div>
																<div>
																	<p className="text-gray-600">Entradas</p>
																	<p className="font-medium text-black">
																		${precioCalculado.entradas.toLocaleString()}
																	</p>
																</div>
																<div>
																	<p className="text-gray-600">Total</p>
																	<p className="text-lg font-bold text-[#FF6600]">
																		${precioCalculado.total.toLocaleString()}
																	</p>
																</div>
															</div>
														</div>
													)}
											</div>
										</div>
										<div className="flex justify-end gap-2">
											<DialogClose asChild>
												<Button variant="outline" className="rounded-lg">
													Cancelar
												</Button>
											</DialogClose>
											<Button className="rounded-lg bg-[#FF6600] text-white hover:bg-[#E55A00]">
												Crear Venta
											</Button>
										</div>
									</DialogContent>
								</Dialog>

								<Dialog>
									<DialogTrigger asChild>
										<Button
											variant="outline"
											className="rounded-lg border-gray-200 text-black hover:bg-gray-50"
										>
											<Plus className="mr-2 h-4 w-4" />
											Nueva Recepción
										</Button>
									</DialogTrigger>
									<DialogContent className="max-w-2xl rounded-lg">
										<DialogHeader>
											<DialogTitle className="text-black">Nueva Recepción</DialogTitle>
											<DialogDescription className="text-gray-600">
												Registrar venta recibida de subcontratos
											</DialogDescription>
										</DialogHeader>
										<div className="grid grid-cols-2 gap-4 py-4">
											<div className="space-y-2">
												<label className="text-sm font-medium text-black">Empresa/Agencia</label>
												<Input placeholder="Nombre de la empresa" className="rounded-lg" />
											</div>
											<div className="space-y-2">
												<label className="text-sm font-medium text-black">Voucher Origen</label>
												<Input placeholder="ID del voucher" className="rounded-lg" />
											</div>
											<div className="space-y-2">
												<label className="text-sm font-medium text-black">Tour</label>
												<Select>
													<SelectTrigger className="w-full rounded-lg">
														<SelectValue placeholder="Seleccionar tour" />
													</SelectTrigger>
													<SelectContent>
														<SelectItem value="valle-luna">Valle de la Luna</SelectItem>
														<SelectItem value="torres-paine">Torres del Paine</SelectItem>
														<SelectItem value="geysers-tatio">Geysers del Tatio</SelectItem>
													</SelectContent>
												</Select>
											</div>
											<div className="space-y-2">
												<label className="text-sm font-medium text-black">Monto</label>
												<Input type="number" placeholder="0" className="rounded-lg" />
											</div>
										</div>
										<div className="flex justify-end gap-2">
											<DialogClose asChild>
												<Button variant="outline" className="rounded-lg">
													Cancelar
												</Button>
											</DialogClose>
											<Button className="rounded-lg bg-[#FF6600] text-white hover:bg-[#E55A00]">
												Crear Recepción
											</Button>
										</div>
									</DialogContent>
								</Dialog>
							</div>

							<div className="flex flex-1 gap-2">
								<div className="relative flex-1">
									<Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
									<Input
										placeholder="Buscar por voucher, cliente, tour..."
										className="rounded-lg border-gray-200 pl-10"
										value={searchTerm}
										onChange={(e) => setSearchTerm(e.target.value)}
									/>
								</div>
								<Select value={statusFilter} onValueChange={setStatusFilter}>
									<SelectTrigger className="w-40 rounded-lg">
										<SelectValue placeholder="Estado" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">Todos</SelectItem>
										<SelectItem value="Confirmado">Confirmado</SelectItem>
										<SelectItem value="Pendiente">Pendiente</SelectItem>
										<SelectItem value="Pagado">Pagado</SelectItem>
										<SelectItem value="Cancelado">Cancelado</SelectItem>
									</SelectContent>
								</Select>
								<Select value={canalFilter} onValueChange={setCanalFilter}>
									<SelectTrigger className="w-40 rounded-lg">
										<SelectValue placeholder="Canal" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">Todos</SelectItem>
										<SelectItem value="Online">Online</SelectItem>
										<SelectItem value="Físico">Físico</SelectItem>
										<SelectItem value="Operador">Operador</SelectItem>
									</SelectContent>
								</Select>
							</div>
						</div>

						{/* Vouchers Table */}
						<Card className="rounded-lg border-gray-200">
							<CardHeader>
								<CardTitle className="text-black">Lista de Vouchers</CardTitle>
								<CardDescription className="text-gray-600">
									Gestión completa de todas las ventas registradas
								</CardDescription>
							</CardHeader>
							<CardContent>
								<Table>
									<TableHeader>
										<TableRow className="hover:bg-gray-50">
											<TableHead className="font-medium text-black">
												<Button variant="ghost" className="p-0 hover:bg-transparent">
													Voucher <ArrowUpDown className="ml-1 h-3 w-3" />
												</Button>
											</TableHead>
											<TableHead className="font-medium text-black">Tour/Evento</TableHead>
											<TableHead className="font-medium text-black">Cliente</TableHead>
											<TableHead className="font-medium text-black">Fecha</TableHead>
											<TableHead className="font-medium text-black">Pax</TableHead>
											<TableHead className="font-medium text-black">Monto</TableHead>
											<TableHead className="font-medium text-black">Estado</TableHead>
											<TableHead className="font-medium text-black">Canal</TableHead>
											<TableHead className="font-medium text-black">Acciones</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{filteredVouchers.map((voucher) => (
											<TableRow key={voucher.id} className="hover:bg-gray-50">
												<TableCell className="font-mono text-sm text-[#FF6600]">
													{voucher.id}
												</TableCell>
												<TableCell className="font-medium text-black">
													<div className="flex items-center space-x-2">
														<MapPin className="h-4 w-4 text-gray-400" />
														<span>{voucher.tour}</span>
													</div>
												</TableCell>
												<TableCell className="text-black">{voucher.cliente}</TableCell>
												<TableCell className="text-gray-600">{voucher.fecha}</TableCell>
												<TableCell className="text-center text-black">{voucher.pax}</TableCell>
												<TableCell className="font-medium text-black">
													${voucher.monto.toLocaleString()}
												</TableCell>
												<TableCell>{getEstadoBadge(voucher.estado)}</TableCell>
												<TableCell>
													<Badge variant="outline" className="text-gray-600">
														{voucher.canal}
													</Badge>
												</TableCell>
												<TableCell>
													<div className="flex space-x-2">
														<Button
															variant="ghost"
															size="sm"
															className="rounded-lg text-gray-600 hover:text-[#FF6600]"
														>
															<Eye className="h-4 w-4" />
														</Button>
														<Button
															variant="ghost"
															size="sm"
															className="rounded-lg text-gray-600 hover:text-[#FF6600]"
														>
															<Edit className="h-4 w-4" />
														</Button>
														<Button
															variant="ghost"
															size="sm"
															className="rounded-lg text-gray-600 hover:text-[#FF6600]"
														>
															<Download className="h-4 w-4" />
														</Button>
													</div>
												</TableCell>
											</TableRow>
										))}
									</TableBody>
								</Table>
							</CardContent>
						</Card>
					</div>
				</main>
			</div>
		</div>
	)
}
