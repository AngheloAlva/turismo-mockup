"use client";

import { useState, useMemo } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { Navbar } from "@/components/navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Clock, 
  CheckCircle,
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Building,
  ArrowDownToLine,
  ArrowUpFromLine,
  ArrowLeftRight,
  Calendar,
  AlertCircle,
  DollarSign,
  ArrowDown,
  ArrowUp,
  Receipt
} from "lucide-react";
import {
  DialogHeader,
} from "@/components/ui/dialog";

// Data fake para recepciones (ventas recibidas de otras empresas)
const recepciones = [
  {
    id: "R-001",
    voucherOrigen: "EXT-2024-001",
    agenciaEmpresa: "Turismo Atacama SpA",
    tour: "Valle de la Luna",
    fecha: "2024-01-15",
    pasajeros: 4,
    monto: 120000,
    recibido: true,
    fechaRecepcion: "2024-01-10",
    estadoPago: "Pagado",
    fechaPago: "2024-01-12",
    observaciones: "Pago por transferencia bancaria"
  },
  {
    id: "R-002", 
    voucherOrigen: "PTG-2024-045",
    agenciaEmpresa: "Patagonia Adventures",
    tour: "Torres del Paine",
    fecha: "2024-01-16",
    pasajeros: 6,
    monto: 350000,
    recibido: true,
    fechaRecepcion: "2024-01-11",
    estadoPago: "Pendiente",
    fechaPago: null,
    observaciones: "Esperando confirmación de pago"
  },
  {
    id: "R-003",
    voucherOrigen: "NOR-2024-123",
    agenciaEmpresa: "Norte Grande Tours",
    tour: "Geysers del Tatio", 
    fecha: "2024-01-17",
    pasajeros: 2,
    monto: 80000,
    recibido: false,
    fechaRecepcion: null,
    estadoPago: "Pendiente",
    fechaPago: null,
    observaciones: "Voucher en proceso de validación"
  }
];

// Data fake para traspasos enviados (ventas enviadas a otras empresas)
const traspasosEnviados = [
  {
    id: "TE-001",
    voucherLocal: "V-2024-001240",
    agenciaDestino: "Andes Explorer",
    tour: "Salar de Uyuni",
    fecha: "2024-01-18",
    pasajeros: 3,
    montoTraspaso: 200000,
    comision: 15000,
    estadoTraspaso: "Confirmado",
    fechaTraspaso: "2024-01-13",
    observaciones: "Traspaso confirmado, comisión descontada"
  },
  {
    id: "TE-002",
    voucherLocal: "V-2024-001241", 
    agenciaDestino: "Glaciares Patagonia",
    tour: "Glaciar Grey",
    fecha: "2024-01-19",
    pasajeros: 5,
    montoTraspaso: 450000,
    comision: 35000,
    estadoTraspaso: "Pendiente",
    fechaTraspaso: "2024-01-14",
    observaciones: "Esperando confirmación de la agencia receptora"
  },
  {
    id: "TE-003",
    voucherLocal: "V-2024-001242",
    agenciaDestino: "Desert Adventures",
    tour: "Laguna Cejar",
    fecha: "2024-01-20",
    pasajeros: 4,
    montoTraspaso: 160000,
    comision: 12000,
    estadoTraspaso: "Rechazado",
    fechaTraspaso: "2024-01-15",
    observaciones: "Rechazado por capacidad completa"
  }
];

function getEstadoPagoBadge(estado: string) {
  switch (estado) {
    case "Pagado":
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
        <CheckCircle className="w-3 h-3 mr-1" />
        Pagado
      </Badge>;
    case "Pendiente":
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
        <Clock className="w-3 h-3 mr-1" />
        Pendiente
      </Badge>;
    default:
      return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">{estado}</Badge>;
  }
}

function getEstadoTraspasoBadge(estado: string) {
  switch (estado) {
    case "Confirmado":
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
        <CheckCircle className="w-3 h-3 mr-1" />
        Confirmado
      </Badge>;
    case "Pendiente":
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
        <Clock className="w-3 h-3 mr-1" />
        Pendiente
      </Badge>;
    case "Rechazado":
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
        <AlertCircle className="w-3 h-3 mr-1" />
        Rechazado
      </Badge>;
    default:
      return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">{estado}</Badge>;
  }
}

export default function TraspasosPage() {
  const [activeTab, setActiveTab] = useState("recepciones");
  const [searchTerm, setSearchTerm] = useState("");
  const [estadoFilter, setEstadoFilter] = useState("all");
  const [empresaFilter, setEmpresaFilter] = useState("all");

  // Filtrar recepciones basado en los filtros activos
  const filteredRecepciones = useMemo(() => {
    return recepciones.filter(recepcion => {
      const matchesSearch = 
        recepcion.agenciaEmpresa.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recepcion.tour.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recepcion.voucherOrigen.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesEstado = estadoFilter === "all" || recepcion.estadoPago === estadoFilter;
      const matchesEmpresa = empresaFilter === "all" || recepcion.agenciaEmpresa === empresaFilter;
      
      return matchesSearch && matchesEstado && matchesEmpresa;
    });
  }, [searchTerm, estadoFilter, empresaFilter]);

  // Filtrar envíos basado en los filtros activos
  const filteredEnvios = useMemo(() => {
    return traspasosEnviados.filter(envio => {
      const matchesSearch = 
        envio.agenciaDestino.toLowerCase().includes(searchTerm.toLowerCase()) ||
        envio.tour.toLowerCase().includes(searchTerm.toLowerCase()) ||
        envio.voucherLocal.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesEstado = estadoFilter === "all" || envio.estadoTraspaso === estadoFilter;
      const matchesEmpresa = empresaFilter === "all" || envio.agenciaDestino === empresaFilter;
      
      return matchesSearch && matchesEstado && matchesEmpresa;
    });
  }, [searchTerm, estadoFilter, empresaFilter]);

  // Stats calculadas basadas en los datos filtrados
  const filteredStats = useMemo(() => {
    if (activeTab === "recepciones") {
      const pendientes = filteredRecepciones.filter(item => item.estadoPago === "Pendiente").length;
      const pagados = filteredRecepciones.filter(item => item.estadoPago === "Pagado").length;
      const totalMonto = filteredRecepciones.reduce((sum, item) => sum + item.monto, 0);
      
      return {
        total: filteredRecepciones.length,
        pendientes,
        confirmados: pagados,
        monto: totalMonto,
        totalRecepciones: recepciones.length,
        totalEnvios: traspasosEnviados.length
      };
    } else {
      const pendientes = filteredEnvios.filter(item => item.estadoTraspaso === "Pendiente").length;
      const confirmados = filteredEnvios.filter(item => item.estadoTraspaso === "Confirmado").length;
      const totalMonto = filteredEnvios.reduce((sum, item) => sum + item.montoTraspaso, 0);
      
      return {
        total: filteredEnvios.length,
        pendientes,
        confirmados,
        monto: totalMonto,
        totalRecepciones: recepciones.length,
        totalEnvios: traspasosEnviados.length
      };
    }
  }, [filteredRecepciones, filteredEnvios, activeTab]);

  const handleRecibidoChange = (recepcionId: string, recibido: boolean) => {
    console.log(`Actualizando recibido para ${recepcionId}:`, recibido);
    // Aquí iría la lógica para actualizar el estado de recibido
    // y automáticamente generar el registro de recepción
  };

  return (
    <div className="flex h-screen bg-white">
      <AppSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-white p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-black mb-2">Gestión de Traspasos</h1>
              <p className="text-gray-600">Control de ventas recibidas y enviadas entre empresas</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card className="rounded-lg border-gray-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Total Recepciones
                  </CardTitle>
                  <ArrowDownToLine className="h-4 w-4 text-[#FF6600]" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-black">{recepciones.length}</div>
                  <p className="text-xs text-gray-500">recepciones registradas</p>
                </CardContent>
              </Card>

              <Card className="rounded-lg border-gray-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Pagos Pendientes
                  </CardTitle>
                  <Clock className="h-4 w-4 text-yellow-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-600">
                    {recepciones.filter(r => r.estadoPago === "Pendiente").length}
                  </div>
                  <p className="text-xs text-gray-500">por cobrar</p>
                </CardContent>
              </Card>

              <Card className="rounded-lg border-gray-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Monto Total
                  </CardTitle>
                  <DollarSign className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">
                    ${recepciones.reduce((sum, r) => sum + r.monto, 0).toLocaleString()}
                  </div>
                  <p className="text-xs text-gray-500">total recibido</p>
                </CardContent>
              </Card>

              <Card className="rounded-lg border-gray-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Traspasos Enviados
                  </CardTitle>
                  <ArrowUpFromLine className="h-4 w-4 text-[#FF6600]" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-[#FF6600]">{traspasosEnviados.length}</div>
                  <p className="text-xs text-gray-500">traspasos realizados</p>
                </CardContent>
              </Card>
            </div>

            {/* Tabs for Recepciones y Traspasos Enviados */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="recepciones" className="flex items-center space-x-2">
                  <ArrowDown className="h-4 w-4" />
                  <span>Recepciones</span>
                </TabsTrigger>
                <TabsTrigger value="enviados" className="flex items-center space-x-2">
                  <ArrowUp className="h-4 w-4" />
                  <span>Traspasos Enviados</span>
                </TabsTrigger>
              </TabsList>

              {/* Tab de Recepciones */}
              <TabsContent value="recepciones" className="space-y-6">
                {/* Actions and Filters for Recepciones */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="bg-[#FF6600] hover:bg-[#E55A00] text-white rounded-lg">
                          <Plus className="mr-2 h-4 w-4" />
                          Nueva Recepción
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl rounded-lg">
                        <DialogHeader>
                          <DialogTitle className="text-black">Registrar Nueva Recepción</DialogTitle>
                          <DialogDescription className="text-gray-600">
                            Registrar venta recibida de otra empresa
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid grid-cols-2 gap-4 py-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-black">Empresa/Agencia</label>
                            <Input placeholder="Nombre de la empresa" className="rounded-lg" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-black">Voucher Origen</label>
                            <Input placeholder="ID del voucher externo" className="rounded-lg" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-black">Tour</label>
                            <Select>
                              <SelectTrigger className="rounded-lg">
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
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-black">Fecha del Tour</label>
                            <Input type="date" className="rounded-lg" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-black">Cantidad de Pasajeros</label>
                            <Input type="number" placeholder="0" className="rounded-lg" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-black">Monto</label>
                            <Input type="number" placeholder="0" className="rounded-lg" />
                          </div>
                        </div>
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" className="rounded-lg">Cancelar</Button>
                          <Button className="bg-[#FF6600] hover:bg-[#E55A00] text-white rounded-lg">
                            Registrar Recepción
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  <div className="flex flex-1 gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="Buscar por empresa, voucher, tour..."
                        className="pl-10 rounded-lg border-gray-200"
                      />
                    </div>
                    
                    <Select>
                      <SelectTrigger className="w-40 rounded-lg">
                        <SelectValue placeholder="Estado Pago" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todos</SelectItem>
                        <SelectItem value="pagado">Pagado</SelectItem>
                        <SelectItem value="pendiente">Pendiente</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select>
                      <SelectTrigger className="w-40 rounded-lg">
                        <SelectValue placeholder="Empresa" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todas</SelectItem>
                        <SelectItem value="turismo-atacama">Turismo Atacama</SelectItem>
                        <SelectItem value="patagonia-adventures">Patagonia Adventures</SelectItem>
                        <SelectItem value="norte-grande">Norte Grande Tours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Recepciones Table */}
                <Card className="border-gray-200 rounded-lg">
                  <CardHeader>
                    <CardTitle className="text-black">Recepciones de Otras Empresas</CardTitle>
                    <CardDescription className="text-gray-600">
                      Ventas recibidas de subcontratos y agencias externas
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-gray-50">
                          <TableHead className="text-black font-medium">Empresa/Agencia</TableHead>
                          <TableHead className="text-black font-medium">Voucher Origen</TableHead>
                          <TableHead className="text-black font-medium">Tour</TableHead>
                          <TableHead className="text-black font-medium">Fecha</TableHead>
                          <TableHead className="text-black font-medium">Pax</TableHead>
                          <TableHead className="text-black font-medium">Monto</TableHead>
                          <TableHead className="text-black font-medium">Recibido</TableHead>
                          <TableHead className="text-black font-medium">Estado Pago</TableHead>
                          <TableHead className="text-black font-medium">Acciones</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {recepciones.map((recepcion) => (
                          <TableRow key={recepcion.id} className="hover:bg-gray-50">
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <Building className="h-4 w-4 text-gray-400" />
                                <span className="font-medium text-black">{recepcion.agenciaEmpresa}</span>
                              </div>
                            </TableCell>
                            <TableCell className="font-mono text-sm text-[#FF6600]">
                              {recepcion.voucherOrigen}
                            </TableCell>
                            <TableCell className="text-black">{recepcion.tour}</TableCell>
                            <TableCell className="text-gray-600">{recepcion.fecha}</TableCell>
                            <TableCell className="text-center text-black">{recepcion.pasajeros}</TableCell>
                            <TableCell className="font-medium text-black">
                              ${recepcion.monto.toLocaleString()}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-3">
                                <Switch
                                  checked={recepcion.recibido}
                                  onCheckedChange={(checked) => handleRecibidoChange(recepcion.id, checked)}
                                  className="data-[state=checked]:bg-[#FF6600]"
                                />
                                {recepcion.recibido && (
                                  <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Recibido
                                  </Badge>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>{getEstadoPagoBadge(recepcion.estadoPago)}</TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button variant="ghost" size="sm" className="text-gray-600 hover:text-[#FF6600] rounded-lg">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-gray-600 hover:text-[#FF6600] rounded-lg">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-gray-600 hover:text-[#FF6600] rounded-lg">
                                  <Receipt className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Tab de Traspasos Enviados */}
              <TabsContent value="enviados" className="space-y-6">
                {/* Actions and Filters for Traspasos Enviados */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
                          <Plus className="mr-2 h-4 w-4" />
                          Nuevo Traspaso
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl rounded-lg">
                        <DialogHeader>
                          <DialogTitle className="text-black">Crear Nuevo Traspaso</DialogTitle>
                          <DialogDescription className="text-gray-600">
                            Traspasar venta a otra empresa o agencia
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid grid-cols-2 gap-4 py-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-black">Voucher Local</label>
                            <Select>
                              <SelectTrigger className="rounded-lg">
                                <SelectValue placeholder="Seleccionar voucher" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="V-2024-001240">V-2024-001240</SelectItem>
                                <SelectItem value="V-2024-001241">V-2024-001241</SelectItem>
                                <SelectItem value="V-2024-001242">V-2024-001242</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-black">Agencia Destino</label>
                            <Select>
                              <SelectTrigger className="rounded-lg">
                                <SelectValue placeholder="Seleccionar agencia" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="andes-explorer">Andes Explorer</SelectItem>
                                <SelectItem value="glaciares-patagonia">Glaciares Patagonia</SelectItem>
                                <SelectItem value="desert-adventures">Desert Adventures</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-black">Monto de Traspaso</label>
                            <Input type="number" placeholder="0" className="rounded-lg" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-black">Comisión</label>
                            <Input type="number" placeholder="0" className="rounded-lg" />
                          </div>
                          <div className="col-span-2 space-y-2">
                            <label className="text-sm font-medium text-black">Observaciones</label>
                            <Input placeholder="Notas adicionales del traspaso" className="rounded-lg" />
                          </div>
                        </div>
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" className="rounded-lg">Cancelar</Button>
                          <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
                            Crear Traspaso
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  <div className="flex flex-1 gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="Buscar por voucher, agencia..."
                        className="pl-10 rounded-lg border-gray-200"
                      />
                    </div>
                    
                    <Select>
                      <SelectTrigger className="w-40 rounded-lg">
                        <SelectValue placeholder="Estado" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todos</SelectItem>
                        <SelectItem value="confirmado">Confirmado</SelectItem>
                        <SelectItem value="pendiente">Pendiente</SelectItem>
                        <SelectItem value="rechazado">Rechazado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Traspasos Enviados Table */}
                <Card className="border-gray-200 rounded-lg">
                  <CardHeader>
                    <CardTitle className="text-black">Traspasos Enviados</CardTitle>
                    <CardDescription className="text-gray-600">
                      Ventas traspasadas a otras empresas y agencias
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-gray-50">
                          <TableHead className="text-black font-medium">Voucher Local</TableHead>
                          <TableHead className="text-black font-medium">Agencia Destino</TableHead>
                          <TableHead className="text-black font-medium">Tour</TableHead>
                          <TableHead className="text-black font-medium">Fecha</TableHead>
                          <TableHead className="text-black font-medium">Pax</TableHead>
                          <TableHead className="text-black font-medium">Monto</TableHead>
                          <TableHead className="text-black font-medium">Comisión</TableHead>
                          <TableHead className="text-black font-medium">Estado</TableHead>
                          <TableHead className="text-black font-medium">Acciones</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {traspasosEnviados.map((traspaso) => (
                          <TableRow key={traspaso.id} className="hover:bg-gray-50">
                            <TableCell className="font-mono text-sm text-[#FF6600]">
                              {traspaso.voucherLocal}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <Building className="h-4 w-4 text-gray-400" />
                                <span className="font-medium text-black">{traspaso.agenciaDestino}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-black">{traspaso.tour}</TableCell>
                            <TableCell className="text-gray-600">{traspaso.fecha}</TableCell>
                            <TableCell className="text-center text-black">{traspaso.pasajeros}</TableCell>
                            <TableCell className="font-medium text-black">
                              ${traspaso.montoTraspaso.toLocaleString()}
                            </TableCell>
                            <TableCell className="font-medium text-green-600">
                              ${traspaso.comision.toLocaleString()}
                            </TableCell>
                            <TableCell>{getEstadoTraspasoBadge(traspaso.estadoTraspaso)}</TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button variant="ghost" size="sm" className="text-gray-600 hover:text-blue-600 rounded-lg">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-gray-600 hover:text-blue-600 rounded-lg">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-gray-600 hover:text-blue-600 rounded-lg">
                                  <Receipt className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}
