"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { Navbar } from "@/components/navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  DollarSign,
  CreditCard,
  TrendingUp,
  AlertTriangle
} from "lucide-react";

export default function PagosPage() {
  // Datos de pagos
  const statsCardsData = [
    {
      title: "Ingresos Hoy",
      value: "$2.450.000",
      icon: DollarSign,
      color: "text-green-600"
    },
    {
      title: "Pagos Pendientes",
      value: "$890.000",
      icon: CreditCard,
      color: "text-yellow-600"
    },
    {
      title: "Total Mes",
      value: "$45.200.000",
      icon: TrendingUp,
      color: "text-[#FF6600]"
    }
  ];

  return (
    <div className="flex h-screen flex-1 bg-white">
      <AppSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Navbar />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-white p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-black mb-2">Gestión de Pagos</h1>
              <p className="text-gray-600">Panel financiero y cuadre de caja</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {statsCardsData.map((stat, index) => (
                <Card key={index} className="border-gray-200 rounded-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">{stat.title}</p>
                        <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                      </div>
                      <stat.icon className={`h-8 w-8 ${stat.color}`} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Cuadre de Caja */}
              <Card className="border-gray-200 rounded-lg">
                <CardHeader>
                  <CardTitle className="text-black">Cuadre de Caja Diario</CardTitle>
                  <CardDescription className="text-gray-600">
                    Resumen de movimientos del día
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <span className="font-medium text-black">Efectivo</span>
                      <span className="text-green-600 font-bold">$1.200.000</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                      <span className="font-medium text-black">Transferencias</span>
                      <span className="text-blue-600 font-bold">$890.000</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                      <span className="font-medium text-black">Tarjetas</span>
                      <span className="text-purple-600 font-bold">$360.000</span>
                    </div>
                    <div className="border-t pt-3">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-black text-lg">Total del Día</span>
                        <span className="font-bold text-[#FF6600] text-lg">$2.450.000</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Pagos Pendientes */}
              <Card className="border-gray-200 rounded-lg">
                <CardHeader>
                  <CardTitle className="text-black">Pagos Pendientes</CardTitle>
                  <CardDescription className="text-gray-600">
                    Vouchers con pagos por completar
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-black">V-2024-001</p>
                        <p className="text-sm text-gray-500">Torres del Paine</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-red-600">$220.000</p>
                        <Badge className="bg-red-100 text-red-800 hover:bg-red-100 text-xs">
                          Vencido
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-black">V-2024-002</p>
                        <p className="text-sm text-gray-500">Valle de la Luna</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-yellow-600">$320.000</p>
                        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 text-xs">
                          Parcial
                        </Badge>
                      </div>
                    </div>

                    <div className="flex justify-between items-center p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-black">V-2024-003</p>
                        <p className="text-sm text-gray-500">Geysers del Tatio</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-orange-600">$350.000</p>
                        <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100 text-xs">
                          Pendiente
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Información Adicional */}
            <Card className="border-gray-200 rounded-lg mt-6">
              <CardHeader>
                <CardTitle className="text-black">Funcionalidades del Módulo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <h3 className="font-medium text-black mb-1">Cuadre Diario</h3>
                    <p className="text-sm text-gray-600">Control de ingresos y egresos del día</p>
                  </div>
                  
                  <div className="text-center p-4 border rounded-lg">
                    <CreditCard className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="font-medium text-black mb-1">Métodos de Pago</h3>
                    <p className="text-sm text-gray-600">Efectivo, transferencias y tarjetas</p>
                  </div>
                  
                  <div className="text-center p-4 border rounded-lg">
                    <TrendingUp className="h-8 w-8 text-[#FF6600] mx-auto mb-2" />
                    <h3 className="font-medium text-black mb-1">Reportes</h3>
                    <p className="text-sm text-gray-600">Análisis financiero y tendencias</p>
                  </div>
                  
                  <div className="text-center p-4 border rounded-lg">
                    <AlertTriangle className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="font-medium text-black mb-1">Alertas</h3>
                    <p className="text-sm text-gray-600">Notificaciones de pagos vencidos</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
