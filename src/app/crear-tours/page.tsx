"use client"

import { useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"
import { Clock, DollarSign, Image, CameraIcon } from "lucide-react"

// Data fake para tours existentes
const toursExistentes = [
	{
		id: "TOUR-001",
		nombre: "Valle de la Luna",
		tipo: "Tour",
		duracion: "10 horas",
		precioAdulto: 80000,
		precioNino: 60000,
		precioAdultoMayor: 70000,
		horaInicio: "08:00",
		horaTermino: "18:00",
		estado: "Activo",
		publicadoWeb: true,
		fechaCreacion: "2024-01-10",
	},
	{
		id: "TOUR-002",
		nombre: "Torres del Paine",
		tipo: "Paquete",
		duracion: "3 días",
		precioAdulto: 220000,
		precioNino: 180000,
		precioAdultoMayor: 200000,
		horaInicio: "09:00",
		horaTermino: "19:00",
		estado: "Activo",
		publicadoWeb: true,
		fechaCreacion: "2024-01-08",
	},
	{
		id: "TOUR-003",
		nombre: "Geysers del Tatio",
		tipo: "Tour",
		duracion: "11 horas",
		precioAdulto: 150000,
		precioNino: 120000,
		precioAdultoMayor: 135000,
		horaInicio: "05:00",
		horaTermino: "16:00",
		estado: "Borrador",
		publicadoWeb: false,
		fechaCreacion: "2024-01-15",
	},
]

function getEstadoBadge(estado: string) {
	switch (estado) {
		case "Activo":
			return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Activo</Badge>
		case "Borrador":
			return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Borrador</Badge>
		case "Inactivo":
			return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Inactivo</Badge>
		default:
			return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">{estado}</Badge>
	}
}

export default function CrearToursPage() {
	const [activeTab, setActiveTab] = useState("crear")
	const [showPreview, setShowPreview] = useState(false)
	const [searchTerm, setSearchTerm] = useState("")
	const [estadoFilter, setEstadoFilter] = useState("all")
	const [categoriaFilter, setCategoriaFilter] = useState("all")

	const [nuevoTour, setNuevoTour] = useState({
		nombre: "",
		tipo: "",
		detalle: "",
		duracion: "",
		precioAdulto: "",
		precioNino: "",
		precioAdultoMayor: "",
		traspasoAdulto: "",
		traspasoNino: "",
		traspasoAdultoMayor: "",
		entradaAdulto: "",
		entradaNino: "",
		entradaAdultoMayor: "",
		horaInicio: "",
		horaTermino: "",
		recomendaciones: "",
	})

	return (
		<div className="flex h-screen flex-1 bg-white">
			<AppSidebar />
			<div className="flex flex-1 flex-col overflow-hidden">
				<Navbar />

				<main className="flex-1 overflow-x-hidden overflow-y-auto bg-white p-6">
					<div className="mx-auto max-w-7xl">
						{/* Header */}
						<div className="mb-6">
							<h1 className="mb-2 text-3xl font-bold text-black">Creación de Tours y Paquetes</h1>
							<p className="text-gray-600">
								Desarrollo de nuevos productos turísticos con integración web
							</p>
						</div>

						<div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
							{/* Formulario Crear Nuevo Tour */}
							<div className="lg:col-span-2">
								<Card className="rounded-lg border-gray-200">
									<CardHeader>
										<CardTitle className="text-black">Crear Nuevo Tour/Paquete</CardTitle>
										<CardDescription className="text-gray-600">
											Complete la información para crear un nuevo producto turístico
										</CardDescription>
									</CardHeader>
									<CardContent className="space-y-6">
										{/* Información Básica */}
										<div className="space-y-4">
											<h3 className="text-lg font-medium text-black">Información Básica</h3>
											<div className="grid grid-cols-2 gap-4">
												<div className="space-y-2">
													<label className="text-sm font-medium text-black">Tipo de Evento</label>
													<Select
														value={nuevoTour.tipo}
														onValueChange={(value) => setNuevoTour({ ...nuevoTour, tipo: value })}
													>
														<SelectTrigger className="w-full rounded-lg">
															<SelectValue placeholder="Seleccionar tipo" />
														</SelectTrigger>
														<SelectContent>
															<SelectItem value="tour">Tour Individual</SelectItem>
															<SelectItem value="paquete">Paquete Completo</SelectItem>
															<SelectItem value="transfer">Transfer</SelectItem>
															<SelectItem value="excursion">Excursión</SelectItem>
														</SelectContent>
													</Select>
												</div>
												<div className="space-y-2">
													<label className="text-sm font-medium text-black">Nombre del Tour</label>
													<Input
														placeholder="Ej: Valle de la Luna Nocturno"
														value={nuevoTour.nombre}
														onChange={(e) => setNuevoTour({ ...nuevoTour, nombre: e.target.value })}
														className="rounded-lg"
													/>
												</div>
											</div>

											<div className="space-y-2">
												<label className="text-sm font-medium text-black">Detalle del Tour</label>
												<Textarea
													placeholder="Descripción completa del tour, itinerario, incluye/no incluye..."
													value={nuevoTour.detalle}
													onChange={(e) => setNuevoTour({ ...nuevoTour, detalle: e.target.value })}
													className="min-h-[100px] rounded-lg"
												/>
											</div>

											<div className="grid grid-cols-3 gap-4">
												<div className="space-y-2">
													<label className="text-sm font-medium text-black">Duración</label>
													<Input
														placeholder="Ej: 8 horas, 2 días"
														value={nuevoTour.duracion}
														onChange={(e) =>
															setNuevoTour({ ...nuevoTour, duracion: e.target.value })
														}
														className="rounded-lg"
													/>
												</div>
												<div className="space-y-2">
													<label className="text-sm font-medium text-black">Hora Inicio</label>
													<Input
														type="time"
														value={nuevoTour.horaInicio}
														onChange={(e) =>
															setNuevoTour({ ...nuevoTour, horaInicio: e.target.value })
														}
														className="rounded-lg"
													/>
												</div>
												<div className="space-y-2">
													<label className="text-sm font-medium text-black">Hora Término</label>
													<Input
														type="time"
														value={nuevoTour.horaTermino}
														onChange={(e) =>
															setNuevoTour({ ...nuevoTour, horaTermino: e.target.value })
														}
														className="rounded-lg"
													/>
												</div>
											</div>
										</div>

										{/* Estructura de Precios */}
										<div className="space-y-4">
											<h3 className="text-lg font-medium text-black">Estructura de Precios</h3>
											<div className="grid grid-cols-3 gap-4">
												<div className="space-y-3">
													<h4 className="text-sm font-medium text-gray-600">Precios Públicos</h4>
													<div className="space-y-2">
														<Input
															type="number"
															placeholder="Adulto"
															value={nuevoTour.precioAdulto}
															onChange={(e) =>
																setNuevoTour({ ...nuevoTour, precioAdulto: e.target.value })
															}
															className="rounded-lg"
														/>
														<Input
															type="number"
															placeholder="Niño"
															value={nuevoTour.precioNino}
															onChange={(e) =>
																setNuevoTour({ ...nuevoTour, precioNino: e.target.value })
															}
															className="rounded-lg"
														/>
														<Input
															type="number"
															placeholder="Adulto Mayor"
															value={nuevoTour.precioAdultoMayor}
															onChange={(e) =>
																setNuevoTour({ ...nuevoTour, precioAdultoMayor: e.target.value })
															}
															className="rounded-lg"
														/>
													</div>
												</div>

												<div className="space-y-3">
													<h4 className="text-sm font-medium text-gray-600">Precios Traspaso</h4>
													<div className="space-y-2">
														<Input
															type="number"
															placeholder="Adulto"
															value={nuevoTour.traspasoAdulto}
															onChange={(e) =>
																setNuevoTour({ ...nuevoTour, traspasoAdulto: e.target.value })
															}
															className="rounded-lg"
														/>
														<Input
															type="number"
															placeholder="Niño"
															value={nuevoTour.traspasoNino}
															onChange={(e) =>
																setNuevoTour({ ...nuevoTour, traspasoNino: e.target.value })
															}
															className="rounded-lg"
														/>
														<Input
															type="number"
															placeholder="Adulto Mayor"
															value={nuevoTour.traspasoAdultoMayor}
															onChange={(e) =>
																setNuevoTour({ ...nuevoTour, traspasoAdultoMayor: e.target.value })
															}
															className="rounded-lg"
														/>
													</div>
												</div>

												<div className="space-y-3">
													<h4 className="text-sm font-medium text-gray-600">Costo Entradas</h4>
													<div className="space-y-2">
														<Input
															type="number"
															placeholder="Adulto"
															value={nuevoTour.entradaAdulto}
															onChange={(e) =>
																setNuevoTour({ ...nuevoTour, entradaAdulto: e.target.value })
															}
															className="rounded-lg"
														/>
														<Input
															type="number"
															placeholder="Niño"
															value={nuevoTour.entradaNino}
															onChange={(e) =>
																setNuevoTour({ ...nuevoTour, entradaNino: e.target.value })
															}
															className="rounded-lg"
														/>
														<Input
															type="number"
															placeholder="Adulto Mayor"
															value={nuevoTour.entradaAdultoMayor}
															onChange={(e) =>
																setNuevoTour({ ...nuevoTour, entradaAdultoMayor: e.target.value })
															}
															className="rounded-lg"
														/>
													</div>
												</div>
											</div>
										</div>

										{/* Recomendaciones */}
										<div className="space-y-4">
											<h3 className="text-lg font-medium text-black">Recomendaciones y Notas</h3>
											<Textarea
												placeholder="Recomendaciones especiales, qué llevar, restricciones, etc."
												value={nuevoTour.recomendaciones}
												onChange={(e) =>
													setNuevoTour({ ...nuevoTour, recomendaciones: e.target.value })
												}
												className="min-h-[80px] rounded-lg"
											/>
										</div>

										{/* Foto Representativa */}
										<div className="space-y-4">
											<h3 className="text-lg font-medium text-black">Foto Representativa</h3>
											<div className="rounded-lg border-2 border-dashed border-gray-300 p-8 text-center">
												<CameraIcon className="mx-auto mb-4 h-12 w-12 text-gray-400" />
												<p className="mb-2 text-gray-600">Arrastra una imagen aquí o</p>
												<Button variant="outline" className="rounded-lg">
													Seleccionar Archivo
												</Button>
												<p className="mt-2 text-xs text-gray-500">PNG, JPG hasta 5MB</p>
											</div>
										</div>

										{/* Botones de Acción */}
										<div className="flex justify-end space-x-4 pt-6">
											<Button variant="outline" className="rounded-lg">
												Guardar Borrador
											</Button>
											<Button className="rounded-lg bg-[#FF6600] text-white hover:bg-[#E55A00]">
												Crear y Publicar
											</Button>
										</div>
									</CardContent>
								</Card>
							</div>

							{/* Vista Previa y Tours Existentes */}
							<div className="space-y-6">
								{/* Vista Previa */}
								<Card className="rounded-lg border-gray-200">
									<CardHeader>
										<CardTitle className="text-black">Vista Previa Web</CardTitle>
										<CardDescription className="text-gray-600">
											Cómo se verá en la página web
										</CardDescription>
									</CardHeader>
									<CardContent>
										<div className="rounded-lg bg-gray-50 p-4">
											<div className="mb-3 flex h-32 w-full items-center justify-center rounded-lg bg-gray-200">
												<Image className="h-8 w-8 text-gray-400" />
											</div>
											<h4 className="mb-2 font-medium text-black">
												{nuevoTour.nombre || "Nombre del Tour"}
											</h4>
											<div className="mb-2 flex items-center text-sm text-gray-600">
												<Clock className="mr-1 h-3 w-3" />
												<span>{nuevoTour.duracion || "Duración"}</span>
											</div>
											<div className="mb-3 flex items-center text-sm text-gray-600">
												<DollarSign className="mr-1 h-3 w-3" />
												<span>Desde ${nuevoTour.precioAdulto || "0"}</span>
											</div>
											<p className="line-clamp-3 text-xs text-gray-500">
												{nuevoTour.detalle || "Descripción del tour aparecerá aquí..."}
											</p>
										</div>
									</CardContent>
								</Card>
							</div>
						</div>
					</div>
				</main>
			</div>
		</div>
	)
}
