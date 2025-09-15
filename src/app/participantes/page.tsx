"use client"

import { useState, useMemo } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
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
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import {
	UserCheck,
	Users,
	Globe,
	CheckCircle,
	Search,
	Filter,
	Edit,
	Eye,
	Utensils,
	Phone,
	Mail,
	AlertCircle,
	UserPlus,
	Flag,
	Hotel,
	Clock,
	User,
} from "lucide-react"
import { DialogClose } from "@radix-ui/react-dialog"

// Tipos para TypeScript
type Participante = {
	id: string
	voucher: string
	tour: string
	nombre: string
	identidad: string
	pais: string
	hotel: string
	telefono: string
	email: string
	alimentacion: string
	edad: number
	contactado: boolean
	fechaConfirmacion: string | null
	observaciones: string
}

// Data fake para participantes
const participantes: Participante[] = [
	{
		id: "P-001",
		voucher: "V-2024-001234",
		tour: "Valle de la Luna",
		nombre: "Juan Pérez García",
		identidad: "12.345.678-9",
		pais: "Chile",
		hotel: "Hotel Atacama Desert",
		telefono: "+56 9 8765 4321",
		email: "juan.perez@email.com",
		alimentacion: "Normal",
		edad: 35,
		contactado: true,
		fechaConfirmacion: "2024-01-10",
		observaciones: "Cliente VIP, primera vez en el tour",
	},
	{
		id: "P-002",
		voucher: "V-2024-001234",
		tour: "Valle de la Luna",
		nombre: "María Pérez López",
		identidad: "98.765.432-1",
		pais: "Chile",
		hotel: "Hotel Atacama Desert",
		telefono: "+56 9 8765 4322",
		email: "maria.perez@email.com",
		alimentacion: "Vegetariana",
		edad: 32,
		contactado: true,
		fechaConfirmacion: "2024-01-10",
		observaciones: "Esposa de Juan, vegetariana estricta",
	},
	{
		id: "P-003",
		voucher: "V-2024-001235",
		tour: "Torres del Paine",
		nombre: "Robert Johnson",
		identidad: "Passport: AB123456",
		pais: "Estados Unidos",
		hotel: "EcoCamp Patagonia",
		telefono: "+1 555 123 4567",
		email: "robert.johnson@email.com",
		alimentacion: "Sin restricciones",
		edad: 45,
		contactado: false,
		fechaConfirmacion: null,
		observaciones: "Turista extranjero, no habla español",
	},
	{
		id: "P-004",
		voucher: "V-2024-001236",
		tour: "Geysers del Tatio",
		nombre: "Carmen López Silva",
		identidad: "15.678.432-0",
		pais: "Chile",
		hotel: "Hotel Explora Atacama",
		telefono: "+56 9 7654 3210",
		email: "carmen.lopez@email.com",
		alimentacion: "Celíaca",
		edad: 28,
		contactado: true,
		fechaConfirmacion: "2024-01-12",
		observaciones: "Alergia severa al gluten, llevar comida especial",
	},
	{
		id: "P-005",
		voucher: "V-2024-001237",
		tour: "Salar de Uyuni",
		nombre: "Hans Mueller",
		identidad: "Passport: DE987654",
		pais: "Alemania",
		hotel: "Hotel Luna Salada",
		telefono: "+49 170 123 4567",
		email: "hans.mueller@email.com",
		alimentacion: "Vegano",
		edad: 52,
		contactado: false,
		fechaConfirmacion: null,
		observaciones: "Turista alemán, solicita guía en inglés",
	},
]

function getContactadoBadge(contactado: boolean) {
	return contactado ? (
		<Badge className="bg-green-100 text-green-800 hover:bg-green-100">
			<CheckCircle className="mr-1 h-3 w-3" />
			Contactado
		</Badge>
	) : (
		<Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
			<AlertCircle className="mr-1 h-3 w-3" />
			Pendiente
		</Badge>
	)
}

function AlimentacionBadge({ alimentacion }: { alimentacion: string }) {
	const colors: Record<string, string> = {
		"Normal": "bg-blue-100 text-blue-800",
		"Sin restricciones": "bg-green-100 text-green-800",
		"Vegetariana": "bg-yellow-100 text-yellow-800",
		"Vegano": "bg-purple-100 text-purple-800",
		"Celíaca": "bg-red-100 text-red-800",
	}

	return (
		<Badge
			className={`${colors[alimentacion] || "bg-gray-100 text-gray-800"} hover:${colors[alimentacion] || "bg-gray-100"}`}
		>
			<Utensils className="mr-1 h-3 w-3" />
			{alimentacion}
		</Badge>
	)
}

export default function ParticipantesPage() {
	const [editingParticipant, setEditingParticipant] = useState<Participante | null>(null)
	const [selectedParticipant, setSelectedParticipant] = useState<Participante | null>(null)
	const [searchTerm, setSearchTerm] = useState("")
	const [contactadoFilter, setContactadoFilter] = useState("all")
	const [paisFilter, setPaisFilter] = useState("all")
	// Estado local para manejar cambios de contactado
	const [participantesState, setParticipantesState] = useState<Participante[]>(participantes)

	// Filtrar participantes basado en los filtros activos
	const filteredParticipantes = useMemo(() => {
		return participantesState.filter((participante) => {
			const matchesSearch =
				participante.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
				participante.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
				participante.voucher.toLowerCase().includes(searchTerm.toLowerCase())

			const matchesContactado =
				contactadoFilter === "all" ||
				(contactadoFilter === "contacted" && participante.contactado) ||
				(contactadoFilter === "not_contacted" && !participante.contactado)

			const matchesPais = paisFilter === "all" || participante.pais === paisFilter

			return matchesSearch && matchesContactado && matchesPais
		})
	}, [searchTerm, contactadoFilter, paisFilter])

	// Stats calculadas basadas en los participantes filtrados
	const filteredStats = useMemo(() => {
		const contactados = filteredParticipantes.filter((p) => p.contactado).length
		const noContactados = filteredParticipantes.filter((p) => !p.contactado).length
		const paises = [...new Set(filteredParticipantes.map((p) => p.pais))].length

		return {
			total: filteredParticipantes.length,
			contactados,
			noContactados,
			paises,
		}
	}, [filteredParticipantes])

	const handleContactadoChange = (participanteId: string, contactado: boolean) => {
		setParticipantesState((prevState) =>
			prevState.map((participante) =>
				participante.id === participanteId
					? {
							...participante,
							contactado,
							fechaConfirmacion: contactado ? new Date().toISOString().split("T")[0] : null,
						}
					: participante
			)
		)
		console.log(`Actualizando contactado para ${participanteId}:`, contactado)
	}

	const handleEditParticipante = (participante: Participante) => {
		setEditingParticipant({ ...participante })
	}

	const handleSaveParticipante = () => {
		if (editingParticipant) {
			setEditingParticipant(null)
		}
		console.log("Guardando participante:", editingParticipant)
	}

	return (
		<div className="flex h-screen flex-1 bg-white">
			<AppSidebar />
			<div className="flex flex-1 flex-col overflow-hidden">
				<Navbar />

				<main className="flex-1 overflow-x-hidden overflow-y-auto bg-white p-6">
					<div className="mx-auto max-w-7xl">
						{/* Header */}
						<div className="mb-6">
							<h1 className="mb-2 text-3xl font-bold text-black">Gestión de Participantes</h1>
							<p className="text-gray-600">Datos de viajeros, confirmaciones y seguimiento</p>
						</div>

						{/* Stats Cards */}
						<div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">
										Total Participantes
									</CardTitle>
									<Users className="h-4 w-4 text-[#FF6600]" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-black">{filteredStats.total}</div>
									<p className="text-xs text-gray-500">participantes mostrados</p>
								</CardContent>
							</Card>

							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">Contactados</CardTitle>
									<CheckCircle className="h-4 w-4 text-green-600" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-green-600">
										{filteredStats.contactados}
									</div>
									<p className="text-xs text-gray-500">ya contactados</p>
								</CardContent>
							</Card>

							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">
										No Contactados
									</CardTitle>
									<Clock className="h-4 w-4 text-red-600" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-red-600">
										{filteredStats.noContactados}
									</div>
									<p className="text-xs text-gray-500">pendientes contactar</p>
								</CardContent>
							</Card>

							<Card className="rounded-lg border-gray-200">
								<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
									<CardTitle className="text-sm font-medium text-gray-600">
										Nacionalidades
									</CardTitle>
									<Globe className="h-4 w-4 text-[#FF6600]" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold text-[#FF6600]">{filteredStats.paises}</div>
									<p className="text-xs text-gray-500">países diferentes</p>
								</CardContent>
							</Card>
						</div>

						{/* Actions and Filters */}
						<div className="mb-6 flex flex-col gap-4 sm:flex-row">
							<div className="flex gap-2">
								<Dialog>
									<DialogTrigger asChild>
										<Button className="rounded-lg bg-[#FF6600] text-white hover:bg-[#E55A00]">
											<UserPlus className="mr-2 h-4 w-4" />
											Agregar Participante
										</Button>
									</DialogTrigger>
									<DialogContent className="max-w-2xl rounded-lg">
										<DialogHeader>
											<DialogTitle className="text-black">Agregar Nuevo Participante</DialogTitle>
											<DialogDescription className="text-gray-600">
												Registrar un nuevo participante en el sistema
											</DialogDescription>
										</DialogHeader>
										<div className="grid grid-cols-2 gap-4 py-4">
											<div className="space-y-2">
												<label className="text-sm font-medium text-black">Voucher</label>
												<Select>
													<SelectTrigger className="w-full rounded-lg">
														<SelectValue placeholder="Seleccionar voucher" />
													</SelectTrigger>
													<SelectContent>
														<SelectItem value="V-2024-001234">
															V-2024-001234 - Valle de la Luna
														</SelectItem>
														<SelectItem value="V-2024-001235">
															V-2024-001235 - Torres del Paine
														</SelectItem>
													</SelectContent>
												</Select>
											</div>
											<div className="space-y-2">
												<label className="text-sm font-medium text-black">Nombre Completo</label>
												<Input placeholder="Nombre y apellidos" className="rounded-lg" />
											</div>
											<div className="space-y-2">
												<label className="text-sm font-medium text-black">RUT/Identidad</label>
												<Input placeholder="12.345.678-9 o Passport" className="rounded-lg" />
											</div>
											<div className="space-y-2">
												<label className="text-sm font-medium text-black">País</label>
												<Input placeholder="País de origen" className="rounded-lg" />
											</div>
											<div className="space-y-2">
												<label className="text-sm font-medium text-black">Hotel</label>
												<Input placeholder="Nombre del hotel" className="rounded-lg" />
											</div>
											<div className="space-y-2">
												<label className="text-sm font-medium text-black">Teléfono</label>
												<Input placeholder="+56 9 xxxx xxxx" className="rounded-lg" />
											</div>
											<div className="space-y-2">
												<label className="text-sm font-medium text-black">Email</label>
												<Input type="email" placeholder="correo@email.com" className="rounded-lg" />
											</div>
											<div className="space-y-2">
												<label className="text-sm font-medium text-black">Edad</label>
												<Input type="number" placeholder="25" className="rounded-lg" />
											</div>
											<div className="col-span-2 space-y-2">
												<label className="text-sm font-medium text-black">Alimentación</label>
												<Select>
													<SelectTrigger className="w-full rounded-lg">
														<SelectValue placeholder="Tipo de alimentación" />
													</SelectTrigger>
													<SelectContent>
														<SelectItem value="normal">Normal</SelectItem>
														<SelectItem value="vegetariana">Vegetariana</SelectItem>
														<SelectItem value="vegano">Vegano</SelectItem>
														<SelectItem value="celiaca">Celíaca</SelectItem>
														<SelectItem value="sin-restricciones">Sin restricciones</SelectItem>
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
												Agregar Participante
											</Button>
										</div>
									</DialogContent>
								</Dialog>
							</div>

							<div className="flex flex-1 gap-2">
								<div className="relative flex-1">
									<Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
									<Input
										placeholder="Buscar por nombre, voucher, email..."
										className="rounded-lg border-gray-200 pl-10"
									/>
								</div>

								<Select>
									<SelectTrigger className="w-40 rounded-lg">
										<SelectValue placeholder="Estado" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">Todos</SelectItem>
										<SelectItem value="contactado">Contactados</SelectItem>
										<SelectItem value="pendiente">Pendientes</SelectItem>
									</SelectContent>
								</Select>

								<Select>
									<SelectTrigger className="w-40 rounded-lg">
										<SelectValue placeholder="Tour" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">Todos</SelectItem>
										<SelectItem value="valle-luna">Valle de la Luna</SelectItem>
										<SelectItem value="torres-paine">Torres del Paine</SelectItem>
										<SelectItem value="geysers-tatio">Geysers del Tatio</SelectItem>
									</SelectContent>
								</Select>
							</div>
						</div>

						{/* Participantes Table */}
						<Card className="rounded-lg border-gray-200">
							<CardHeader>
								<CardTitle className="text-black">Lista de Participantes</CardTitle>
								<CardDescription className="text-gray-600">
									Gestión completa de datos de viajeros y confirmaciones
								</CardDescription>
							</CardHeader>
							<CardContent>
								<Table>
									<TableHeader>
										<TableRow className="hover:bg-gray-50">
											<TableHead className="font-medium text-black">Participante</TableHead>
											<TableHead className="font-medium text-black">Voucher/Tour</TableHead>
											<TableHead className="font-medium text-black">Contacto</TableHead>
											<TableHead className="font-medium text-black">Hotel</TableHead>
											<TableHead className="font-medium text-black">Alimentación</TableHead>
											<TableHead className="font-medium text-black">Contactado</TableHead>
											<TableHead className="font-medium text-black">Acciones</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{filteredParticipantes.map((participante) => (
											<TableRow key={participante.id} className="hover:bg-gray-50">
												<TableCell>
													<div className="flex items-center space-x-3">
														<div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF6600]">
															<User className="h-5 w-5 text-white" />
														</div>
														<div>
															<p className="font-medium text-black">{participante.nombre}</p>
															<div className="flex items-center space-x-2 text-xs text-gray-500">
																<Flag className="h-3 w-3" />
																<span>{participante.pais}</span>
																<span>•</span>
																<span>{participante.edad} años</span>
															</div>
														</div>
													</div>
												</TableCell>
												<TableCell>
													<div>
														<p className="font-mono text-sm text-[#FF6600]">
															{participante.voucher}
														</p>
														<p className="text-sm text-gray-600">{participante.tour}</p>
													</div>
												</TableCell>
												<TableCell>
													<div className="space-y-1">
														<div className="flex items-center space-x-2">
															<Phone className="h-3 w-3 text-gray-400" />
															<span className="text-sm text-black">{participante.telefono}</span>
														</div>
														<div className="flex items-center space-x-2">
															<Mail className="h-3 w-3 text-gray-400" />
															<span className="text-sm text-black">{participante.email}</span>
														</div>
													</div>
												</TableCell>
												<TableCell>
													<div className="flex items-center space-x-2">
														<Hotel className="h-4 w-4 text-gray-400" />
														<span className="text-sm text-black">{participante.hotel}</span>
													</div>
												</TableCell>
												<TableCell>
													<AlimentacionBadge alimentacion={participante.alimentacion} />
												</TableCell>
												<TableCell>
													<div className="flex items-center space-x-3">
														{getContactadoBadge(participante.contactado)}
														<Switch
															checked={participante.contactado}
															onCheckedChange={(checked) =>
																handleContactadoChange(participante.id, checked)
															}
															className="data-[state=checked]:bg-[#FF6600]"
														/>
													</div>
												</TableCell>
												<TableCell>
													<div className="flex space-x-2">
														<Dialog>
															<DialogTrigger asChild>
																<Button
																	variant="ghost"
																	size="sm"
																	className="rounded-lg text-gray-600 hover:text-[#FF6600]"
																>
																	<Eye className="h-4 w-4" />
																</Button>
															</DialogTrigger>
															<DialogContent className="max-w-3xl rounded-lg">
																<DialogHeader className="pb-6">
																	<div className="flex items-center space-x-3">
																		<div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF6600]">
																			<User className="h-6 w-6 text-white" />
																		</div>
																		<div>
																			<DialogTitle className="text-xl font-bold text-black">
																				{participante.nombre}
																			</DialogTitle>
																			<DialogDescription className="flex items-center space-x-2 text-gray-600">
																				<Flag className="h-3 w-3" />
																				<span>
																					{participante.pais} • {participante.edad} años
																				</span>
																			</DialogDescription>
																		</div>
																	</div>
																</DialogHeader>

																{/* Información Personal */}
																<div className="space-y-6 py-4">
																	<div>
																		<h3 className="mb-4 flex items-center text-lg font-semibold text-black">
																			<User className="mr-2 h-5 w-5 text-[#FF6600]" />
																			Información Personal
																		</h3>
																		<div className="grid grid-cols-2 gap-6">
																			<div className="space-y-3">
																				<div className="flex items-center space-x-3 rounded-lg bg-gray-50 p-3">
																					<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
																						<span className="font-mono text-sm text-blue-600">
																							ID
																						</span>
																					</div>
																					<div>
																						<p className="text-xs tracking-wide text-gray-500 uppercase">
																							Identidad
																						</p>
																						<p className="font-medium text-black">
																							{participante.identidad}
																						</p>
																					</div>
																				</div>
																			</div>
																			<div className="space-y-3">
																				<div className="flex items-center space-x-3 rounded-lg bg-gray-50 p-3">
																					<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
																						<Globe className="h-5 w-5 text-green-600" />
																					</div>
																					<div>
																						<p className="text-xs tracking-wide text-gray-500 uppercase">
																							Nacionalidad
																						</p>
																						<p className="font-medium text-black">
																							{participante.pais}
																						</p>
																					</div>
																				</div>
																			</div>
																		</div>
																	</div>

																	{/* Información de Contacto */}
																	<div>
																		<h3 className="mb-4 flex items-center text-lg font-semibold text-black">
																			<Phone className="mr-2 h-5 w-5 text-[#FF6600]" />
																			Información de Contacto
																		</h3>
																		<div className="grid grid-cols-1 gap-4">
																			<div className="flex items-center space-x-3 rounded-lg border border-gray-200 p-4 transition-colors hover:bg-gray-50">
																				<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
																					<Phone className="h-5 w-5 text-blue-600" />
																				</div>
																				<div className="flex-1">
																					<p className="text-xs tracking-wide text-gray-500 uppercase">
																						Teléfono
																					</p>
																					<p className="font-medium text-black">
																						{participante.telefono}
																					</p>
																				</div>
																				<Button variant="outline" size="sm" className="rounded-lg">
																					Llamar
																				</Button>
																			</div>
																			<div className="flex items-center space-x-3 rounded-lg border border-gray-200 p-4 transition-colors hover:bg-gray-50">
																				<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
																					<Mail className="h-5 w-5 text-green-600" />
																				</div>
																				<div className="flex-1">
																					<p className="text-xs tracking-wide text-gray-500 uppercase">
																						Email
																					</p>
																					<p className="font-medium text-black">
																						{participante.email}
																					</p>
																				</div>
																				<Button variant="outline" size="sm" className="rounded-lg">
																					Enviar
																				</Button>
																			</div>
																		</div>
																	</div>

																	{/* Información del Viaje */}
																	<div>
																		<h3 className="mb-4 flex items-center text-lg font-semibold text-black">
																			<CheckCircle className="mr-2 h-5 w-5 text-[#FF6600]" />
																			Detalles del Viaje
																		</h3>
																		<div className="grid grid-cols-2 gap-6">
																			<div className="space-y-4">
																				<div className="flex items-center space-x-3 rounded-lg border border-orange-200 bg-orange-50 p-3">
																					<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FF6600]">
																						<span className="font-mono text-xs text-white">
																							{participante.voucher.split("-")[2]}
																						</span>
																					</div>
																					<div>
																						<p className="text-xs tracking-wide text-orange-600 uppercase">
																							Voucher
																						</p>
																						<p className="font-medium text-black">
																							{participante.voucher}
																						</p>
																						<p className="text-sm text-gray-600">
																							{participante.tour}
																						</p>
																					</div>
																				</div>

																				<div className="flex items-center space-x-3 rounded-lg bg-gray-50 p-3">
																					<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100">
																						<Hotel className="h-5 w-5 text-purple-600" />
																					</div>
																					<div>
																						<p className="text-xs tracking-wide text-gray-500 uppercase">
																							Alojamiento
																						</p>
																						<p className="font-medium text-black">
																							{participante.hotel}
																						</p>
																					</div>
																				</div>
																			</div>

																			<div className="space-y-4">
																				<div className="flex items-center space-x-3 rounded-lg bg-gray-50 p-3">
																					<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100">
																						<Utensils className="h-5 w-5 text-yellow-600" />
																					</div>
																					<div>
																						<p className="text-xs tracking-wide text-gray-500 uppercase">
																							Alimentación
																						</p>
																						<AlimentacionBadge
																							alimentacion={participante.alimentacion}
																						/>
																					</div>
																				</div>

																				<div className="flex items-center space-x-3 rounded-lg bg-gray-50 p-3">
																					<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100">
																						<Clock className="h-5 w-5 text-indigo-600" />
																					</div>
																					<div>
																						<p className="text-xs tracking-wide text-gray-500 uppercase">
																							Confirmación
																						</p>
																						{participante.fechaConfirmacion ? (
																							<div className="flex items-center space-x-2">
																								<Badge className="bg-green-100 text-green-800">
																									<CheckCircle className="mr-1 h-3 w-3" />
																									Confirmado
																								</Badge>
																								<span className="text-sm text-gray-600">
																									{participante.fechaConfirmacion}
																								</span>
																							</div>
																						) : (
																							<Badge className="bg-yellow-100 text-yellow-800">
																								<Clock className="mr-1 h-3 w-3" />
																								Pendiente
																							</Badge>
																						)}
																					</div>
																				</div>
																			</div>
																		</div>
																	</div>

																	{/* Observaciones */}
																	<div>
																		<h3 className="mb-4 flex items-center text-lg font-semibold text-black">
																			<AlertCircle className="mr-2 h-5 w-5 text-[#FF6600]" />
																			Observaciones Especiales
																		</h3>
																		<div className="rounded-lg border border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50 p-4">
																			<p className="leading-relaxed text-black">
																				{participante.observaciones}
																			</p>
																		</div>
																	</div>
																</div>
															</DialogContent>
														</Dialog>

														<Button
															variant="ghost"
															size="sm"
															disabled
															className="cursor-not-allowed rounded-lg text-gray-400"
															title="Función no disponible"
														>
															<Edit className="h-4 w-4" />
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
