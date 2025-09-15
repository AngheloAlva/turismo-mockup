"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { AppSidebar } from "@/components/app-sidebar"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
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
	Calendar,
	Users,
	MapPin,
	Clock,
	User,
	Car,
	Search,
	Filter,
	UserCheck,
	Settings,
	Eye,
	Image,
} from "lucide-react"

// Data fake para tours/eventos
const tours = [
	{
		id: "T-001",
		voucher: "V-2024-001234",
		nombre: "Valle de la Luna",
		fecha: "2024-01-15",
		pasajeros: 12,
		vuelo: "LA-801",
		inicio: "08:00",
		termino: "18:00",
		guia: null,
		conductor: null,
		estado: "Confirmado",
		imagen: "/tour-valle-luna.jpg",
	},
	{
		id: "T-002",
		voucher: "V-2024-001235",
		nombre: "Torres del Paine",
		fecha: "2024-01-16",
		pasajeros: 8,
		vuelo: "LA-802",
		inicio: "09:00",
		termino: "19:00",
		guia: "María González",
		conductor: "Carlos Silva",
		estado: "Asignado",
		imagen: "/tour-torres-paine.jpg",
	},
	{
		id: "T-003",
		voucher: "V-2024-001236",
		nombre: "Geysers del Tatio",
		fecha: "2024-01-17",
		pasajeros: 6,
		vuelo: "LA-803",
		inicio: "05:00",
		termino: "16:00",
		guia: null,
		conductor: "Juan Pérez",
		estado: "Pendiente",
		imagen: "/tour-geysers.jpg",
	},
	{
		id: "T-004",
		voucher: "V-2024-001237",
		nombre: "Salar de Uyuni",
		fecha: "2024-01-18",
		pasajeros: 4,
		vuelo: "LA-804",
		inicio: "07:00",
		termino: "20:00",
		guia: "Laura Fernández",
		conductor: null,
		estado: "Confirmado",
		imagen: "/tour-salar.jpg",
	},
	{
		id: "T-005",
		voucher: "V-2024-001238",
		nombre: "Glaciar Grey",
		fecha: "2024-01-19",
		pasajeros: 10,
		vuelo: "LA-805",
		inicio: "10:00",
		termino: "17:00",
		guia: "Diego Torres",
		conductor: "Patricia Morales",
		estado: "Asignado",
		imagen: "/tour-glaciar.jpg",
	},
]

// Data fake para guías y conductores
const guias = ["María González", "Laura Fernández", "Diego Torres", "Carmen López", "Roberto Kim"]

const conductores = ["Carlos Silva", "Juan Pérez", "Patricia Morales", "Miguel Herrera", "Ana Ruiz"]

function getEstadoBadge(estado: string) {
	switch (estado) {
		case "Confirmado":
			return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Confirmado</Badge>
		case "Asignado":
			return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Asignado</Badge>
		case "Pendiente":
			return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pendiente</Badge>
		case "Cancelado":
			return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Cancelado</Badge>
		default:
			return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">{estado}</Badge>
	}
}

export default function ToursPage() {
	const [selectedTours, setSelectedTours] = useState<string[]>([])
	const [bulkAssignGuia, setBulkAssignGuia] = useState(false)
	const [bulkAssignConductor, setBulkAssignConductor] = useState(false)
	const [searchTerm, setSearchTerm] = useState("")
	const [estadoFilter, setEstadoFilter] = useState("all")
	const [guiaFilter, setGuiaFilter] = useState("all")
	const [selectedGuia, setSelectedGuia] = useState("")
	const [selectedConductor, setSelectedConductor] = useState("")

	// Filtrar tours basado en los filtros activos
	const filteredTours = useMemo(() => {
		return tours.filter((tour) => {
			const matchesSearch =
				tour.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
				tour.voucher.toLowerCase().includes(searchTerm.toLowerCase()) ||
				tour.fecha.toLowerCase().includes(searchTerm.toLowerCase())

			const matchesEstado = estadoFilter === "all" || tour.estado === estadoFilter
			const matchesGuia = guiaFilter === "all" || tour.guia === guiaFilter

			return matchesSearch && matchesEstado && matchesGuia
		})
	}, [searchTerm, estadoFilter, guiaFilter])

	// Stats calculadas basadas en los tours filtrados
	const filteredStats = useMemo(() => {
		const activos = filteredTours.filter((t) => t.estado === "Activo").length
		const confirmados = filteredTours.filter((t) => t.estado === "Confirmado").length
		const totalOcupacion = filteredTours.reduce((sum, t) => sum + t.pasajeros, 0)
		const avgOcupacion =
			filteredTours.length > 0 ? Math.round(totalOcupacion / filteredTours.length) : 0
		const sinGuia = filteredTours.filter((t) => t.guia === null).length

		return {
			total: filteredTours.length,
			activos,
			confirmados,
			ocupacion: avgOcupacion,
			sinGuia,
		}
	}, [filteredTours])

	const handleSelectAll = (checked: boolean) => {
		if (checked) {
			setSelectedTours(tours.map((tour) => tour.id))
		} else {
			setSelectedTours([])
		}
	}

	const handleSelectTour = (tourId: string, checked: boolean) => {
		if (checked) {
			setSelectedTours([...selectedTours, tourId])
		} else {
			setSelectedTours(selectedTours.filter((id) => id !== tourId))
		}
	}

	const handleAsignarGuia = () => {
		if (selectedGuia && selectedTours.length > 0) {
			// Aquí iría la lógica para asignar el guía seleccionado a los tours seleccionados
			console.log(`Asignando guía ${selectedGuia} a tours:`, selectedTours)
			setSelectedTours([])
			setSelectedGuia("")
		}
	}

	const handleAsignarConductor = () => {
		if (selectedConductor && selectedTours.length > 0) {
			// Aquí iría la lógica para asignar el conductor seleccionado a los tours seleccionados
			console.log(`Asignando conductor ${selectedConductor} a tours:`, selectedTours)
			setSelectedTours([])
			setSelectedConductor("")
		}
	}

	return (
		<div className="flex h-screen flex-1 bg-white">
			<AppSidebar />
			<div className="flex flex-1 flex-col overflow-hidden">
				<Navbar />

				<main className="flex-1 overflow-x-hidden overflow-y-auto bg-white p-6">
					<div className="mx-auto max-w-7xl">
						{/* Header */}
						<div className="mb-6 flex items-center justify-between">
							<div>
								<h1 className="mb-2 text-3xl font-bold text-black">
									Panel de Gestión Tours/Eventos
								</h1>
								<p className="text-gray-600">Programación, asignación de guías y conductores</p>
							</div>
							<Link href="/crear-tours">
								<Button className="rounded-lg bg-[#FF6600] text-white hover:bg-[#E55A00]">
									Crear Tour
								</Button>
							</Link>
						</div>

						{/* Stats Cards */}
						<div className="mb-6 grid grid-cols-4 gap-6">
							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">Total Tours</CardTitle>
									<Calendar className="h-4 w-4 text-[#FF6600]" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-[#FF6600]">{filteredStats.total}</div>
									<p className="text-xs text-gray-500">eventos programados</p>
								</CardContent>
							</Card>

							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">
										Tours Confirmados
									</CardTitle>
									<MapPin className="h-4 w-4 text-[#FF6600]" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-[#FF6600]">
										{filteredStats.confirmados}
									</div>
									<p className="text-xs text-gray-500">listos para operar</p>
								</CardContent>
							</Card>

							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">
										Ocupación Promedio
									</CardTitle>
									<Users className="h-4 w-4 text-[#FF6600]" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-[#FF6600]">
										{Math.round(
											tours.reduce((sum, t) => sum + (t.pasajeros / 8) * 100, 0) / tours.length
										)}
										%
									</div>
									<p className="text-xs text-gray-500">capacidad utilizada</p>
								</CardContent>
							</Card>

							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">
										Sin Guía Asignado
									</CardTitle>
									<UserCheck className="h-4 w-4 text-[#FF6600]" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-[#FF6600]">{filteredStats.sinGuia}</div>
									<p className="text-xs text-gray-500">requieren asignación</p>
								</CardContent>
							</Card>
						</div>

						{/* Bulk Actions */}
						{selectedTours.length > 0 && (
							<Card className="mb-6 rounded-lg border-[#FF6600]/20">
								<CardContent className="p-4">
									<div className="flex items-center justify-between">
										<div className="flex items-center space-x-4">
											<span className="text-sm font-medium text-black">
												{selectedTours.length} tour(s) seleccionado(s)
											</span>

											<div className="flex items-center space-x-2">
												<Select value={selectedGuia} onValueChange={setSelectedGuia}>
													<SelectTrigger className="w-48 rounded-lg">
														<SelectValue placeholder="Seleccionar guía" />
													</SelectTrigger>
													<SelectContent>
														{guias.map((guia) => (
															<SelectItem key={guia} value={guia}>
																{guia}
															</SelectItem>
														))}
													</SelectContent>
												</Select>
												<Button
													onClick={handleAsignarGuia}
													disabled={!selectedGuia}
													className="rounded-lg bg-[#FF6600] text-white hover:bg-[#E55A00]"
												>
													Asignar Guía
												</Button>
											</div>

											<div className="flex items-center space-x-2">
												<Select value={selectedConductor} onValueChange={setSelectedConductor}>
													<SelectTrigger className="w-48 rounded-lg">
														<SelectValue placeholder="Seleccionar conductor" />
													</SelectTrigger>
													<SelectContent>
														{conductores.map((conductor) => (
															<SelectItem key={conductor} value={conductor}>
																{conductor}
															</SelectItem>
														))}
													</SelectContent>
												</Select>
												<Button
													onClick={handleAsignarConductor}
													disabled={!selectedConductor}
													className="rounded-lg bg-blue-600 text-white hover:bg-blue-700"
												>
													Asignar Conductor
												</Button>
											</div>
										</div>

										<Button
											variant="outline"
											onClick={() => setSelectedTours([])}
											className="rounded-lg"
										>
											Cancelar Selección
										</Button>
									</div>
								</CardContent>
							</Card>
						)}

						{/* Tours Table */}
						<Card className="rounded-lg border-gray-200">
							<CardHeader>
								<CardTitle className="text-black">Lista de Tours/Eventos</CardTitle>
								<CardDescription className="text-gray-600">
									Gestión completa de programación y asignaciones
								</CardDescription>
							</CardHeader>
							<CardContent>
								<Table>
									<TableHeader>
										<TableRow className="hover:bg-gray-50">
											<TableHead className="w-12">
												<Checkbox
													checked={selectedTours.length === tours.length}
													onCheckedChange={handleSelectAll}
													className="rounded border-gray-300"
												/>
											</TableHead>
											<TableHead className="font-medium text-black">Tour</TableHead>
											<TableHead className="font-medium text-black">Voucher</TableHead>
											<TableHead className="font-medium text-black">Fecha</TableHead>
											<TableHead className="font-medium text-black">Pasajeros</TableHead>
											<TableHead className="font-medium text-black">Vuelo</TableHead>
											<TableHead className="font-medium text-black">Horario</TableHead>
											<TableHead className="font-medium text-black">Guía</TableHead>
											<TableHead className="font-medium text-black">Conductor</TableHead>
											<TableHead className="font-medium text-black">Estado</TableHead>
											<TableHead className="font-medium text-black">Acciones</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{filteredTours.map((tour) => (
											<TableRow key={tour.id} className="hover:bg-gray-50">
												<TableCell>
													<Checkbox
														checked={selectedTours.includes(tour.id)}
														onCheckedChange={(checked) =>
															handleSelectTour(tour.id, checked as boolean)
														}
														className="rounded border-gray-300"
													/>
												</TableCell>
												<TableCell>
													<div className="flex items-center space-x-3">
														<div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
															<Image className="h-6 w-6 text-gray-400" />
														</div>
														<div>
															<p className="font-medium text-black">{tour.nombre}</p>
															<p className="text-xs text-gray-500">{tour.id}</p>
														</div>
													</div>
												</TableCell>
												<TableCell className="font-mono text-sm text-[#FF6600]">
													{tour.voucher}
												</TableCell>
												<TableCell className="text-black">{tour.fecha}</TableCell>
												<TableCell className="text-center">
													<div className="flex items-center justify-center space-x-1">
														<Users className="h-4 w-4 text-gray-400" />
														<span className="text-black">{tour.pasajeros}</span>
													</div>
												</TableCell>
												<TableCell className="text-gray-600">{tour.vuelo}</TableCell>
												<TableCell>
													<div className="flex items-center space-x-1 text-gray-600">
														<Clock className="h-4 w-4" />
														<span className="text-sm">
															{tour.inicio} - {tour.termino}
														</span>
													</div>
												</TableCell>
												<TableCell>
													{tour.guia ? (
														<div className="flex items-center space-x-2">
															<User className="h-4 w-4 text-green-500" />
															<span className="text-black">{tour.guia}</span>
														</div>
													) : (
														<Badge variant="outline" className="border-yellow-300 text-yellow-600">
															Sin asignar
														</Badge>
													)}
												</TableCell>
												<TableCell>
													{tour.conductor ? (
														<div className="flex items-center space-x-2">
															<Car className="h-4 w-4 text-blue-500" />
															<span className="text-black">{tour.conductor}</span>
														</div>
													) : (
														<Badge variant="outline" className="border-yellow-300 text-yellow-600">
															Sin asignar
														</Badge>
													)}
												</TableCell>
												<TableCell>{getEstadoBadge(tour.estado)}</TableCell>
												<TableCell>
													<div className="flex space-x-2">
														<Button
															variant="ghost"
															size="sm"
															className="rounded-lg text-gray-600 hover:text-[#FF6600]"
														>
															<Eye className="h-4 w-4" />
														</Button>
														<Dialog>
															<DialogTrigger asChild>
																<Button
																	variant="ghost"
																	size="sm"
																	className="rounded-lg text-gray-600 hover:text-[#FF6600]"
																>
																	<Settings className="h-4 w-4" />
																</Button>
															</DialogTrigger>
															<DialogContent className="max-w-md rounded-lg">
																<DialogHeader>
																	<DialogTitle className="text-black">Asignar Personal</DialogTitle>
																	<DialogDescription className="text-gray-600">
																		{tour.nombre} - {tour.fecha}
																	</DialogDescription>
																</DialogHeader>
																<div className="space-y-4 py-4">
																	<div className="space-y-2">
																		<label className="text-sm font-medium text-black">Guía</label>
																		<Select defaultValue={tour.guia || ""}>
																			<SelectTrigger className="w-full rounded-lg">
																				<SelectValue placeholder="Seleccionar guía" />
																			</SelectTrigger>
																			<SelectContent>
																				{guias.map((guia) => (
																					<SelectItem key={guia} value={guia}>
																						{guia}
																					</SelectItem>
																				))}
																			</SelectContent>
																		</Select>
																	</div>
																	<div className="space-y-2">
																		<label className="text-sm font-medium text-black">
																			Conductor
																		</label>
																		<Select defaultValue={tour.conductor || ""}>
																			<SelectTrigger className="w-full rounded-lg">
																				<SelectValue placeholder="Seleccionar conductor" />
																			</SelectTrigger>
																			<SelectContent>
																				{conductores.map((conductor) => (
																					<SelectItem key={conductor} value={conductor}>
																						{conductor}
																					</SelectItem>
																				))}
																			</SelectContent>
																		</Select>
																	</div>
																</div>
																<div className="flex justify-end gap-2">
																	<DialogClose asChild>
																		<Button variant="outline" className="rounded-lg">
																			Cancelar
																		</Button>
																	</DialogClose>
																	<Button className="rounded-lg bg-[#FF6600] text-white hover:bg-[#E55A00]">
																		Guardar
																	</Button>
																</div>
															</DialogContent>
														</Dialog>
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
