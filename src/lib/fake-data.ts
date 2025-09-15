// Data fake completa para demos del sistema TurismoChileTours

export interface Voucher {
  id: string;
  fecha: string;
  cliente: string;
  tour: string;
  participantes: number;
  total: number;
  pagado: number;
  estado: "Confirmado" | "Pendiente" | "Cancelado" | "En Proceso";
  metodoPago: "Efectivo" | "Transferencia" | "Tarjeta" | "Mixto";
  guia?: string;
  conductor?: string;
}

export interface Participante {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  nacionalidad: string;
  edad: number;
  alimentacion: "Sin Restricciones" | "Vegetariano" | "Vegano" | "Celiaco" | "Diabético";
  voucher: string;
  contactado: boolean;
  fechaContacto?: string;
}

export interface Tour {
  id: string;
  nombre: string;
  fecha: string;
  tipo: "Tour" | "Paquete" | "Transfer" | "Excursión";
  participantes: number;
  capacidad: number;
  guia?: string;
  conductor?: string;
  vehiculo?: string;
  estado: "Programado" | "En Curso" | "Finalizado" | "Cancelado";
  horaInicio: string;
  horaFin: string;
}

export interface GuiaConductor {
  id: string;
  nombre: string;
  tipo: "Guía" | "Conductor" | "Ambos";
  telefono: string;
  idiomas: string[];
  disponible: boolean;
  calificacion: number;
  toursAsignados: number;
}

export interface Recepcion {
  id: string;
  fechaRecepcion: string;
  empresaOrigen: string;
  contactoOrigen: string;
  servicio: string;
  pax: number;
  fechaServicio: string;
  montoRecibido: number;
  comision: number;
  estadoPago: "Pendiente" | "Pagado" | "Atrasado";
  estadoTraspaso: "Recibido" | "Confirmado" | "En Tránsito" | "Entregado";
}

export interface TraspasoEnviado {
  id: string;
  fechaEnvio: string;
  empresaDestino: string;
  contactoDestino: string;
  servicio: string;
  pax: number;
  fechaServicio: string;
  montoEnviado: number;
  comision: number;
  estadoPago: "Pendiente" | "Pagado" | "Atrasado";
  estadoTraspaso: "Enviado" | "Recibido" | "En Proceso" | "Completado";
}

export interface TourCreado {
  id: string;
  nombre: string;
  tipo: "Tour" | "Paquete" | "Transfer" | "Excursión";
  duracion: string;
  precioAdulto: number;
  precioNino: number;
  precioAdultoMayor: number;
  traspasoAdulto: number;
  traspasoNino: number;
  traspasoAdultoMayor: number;
  entradaAdulto: number;
  entradaNino: number;
  entradaAdultoMayor: number;
  horaInicio: string;
  horaTermino: string;
  estado: "Activo" | "Borrador" | "Inactivo";
  publicadoWeb: boolean;
  fechaCreacion: string;
  detalle: string;
  recomendaciones: string;
}

// Data fake - Vouchers
export const vouchersData: Voucher[] = [
  {
    id: "V-2024-001",
    fecha: "2024-01-15",
    cliente: "María González",
    tour: "Valle de la Luna",
    participantes: 4,
    total: 320000,
    pagado: 320000,
    estado: "Confirmado",
    metodoPago: "Transferencia",
    guia: "Carlos Silva",
    conductor: "Juan Pérez"
  },
  {
    id: "V-2024-002",
    fecha: "2024-01-16",
    cliente: "Roberto Martínez",
    tour: "Torres del Paine",
    participantes: 2,
    total: 440000,
    pagado: 220000,
    estado: "Pendiente",
    metodoPago: "Mixto",
  },
  {
    id: "V-2024-003",
    fecha: "2024-01-17",
    cliente: "Ana López",
    tour: "Geysers del Tatio",
    participantes: 6,
    total: 900000,
    pagado: 900000,
    estado: "Confirmado",
    metodoPago: "Efectivo",
    guia: "Patricia Rojas",
    conductor: "Miguel Torres"
  },
  {
    id: "V-2024-004",
    fecha: "2024-01-18",
    cliente: "David Wilson",
    tour: "Salar de Atacama",
    participantes: 3,
    total: 390000,
    pagado: 0,
    estado: "En Proceso",
    metodoPago: "Tarjeta",
  },
  {
    id: "V-2024-005",
    fecha: "2024-01-19",
    cliente: "Carmen Ruiz",
    tour: "Lagunas Altiplánicas",
    participantes: 5,
    total: 625000,
    pagado: 625000,
    estado: "Confirmado",
    metodoPago: "Transferencia",
    guia: "Carlos Silva",
    conductor: "Juan Pérez"
  }
];

// Data fake - Participantes
export const participantesData: Participante[] = [
  {
    id: "P-001",
    nombre: "María González Pérez",
    email: "maria.gonzalez@email.com",
    telefono: "+56 9 8765 4321",
    nacionalidad: "Chilena",
    edad: 34,
    alimentacion: "Vegetariano",
    voucher: "V-2024-001",
    contactado: true,
    fechaContacto: "2024-01-14"
  },
  {
    id: "P-002",
    nombre: "Carlos González Pérez",
    email: "carlos.gonzalez@email.com",
    telefono: "+56 9 8765 4322",
    nacionalidad: "Chilena",
    edad: 36,
    alimentacion: "Sin Restricciones",
    voucher: "V-2024-001",
    contactado: true,
    fechaContacto: "2024-01-14"
  },
  {
    id: "P-003",
    nombre: "Roberto Martínez Silva",
    email: "roberto.martinez@email.com",
    telefono: "+56 9 7654 3210",
    nacionalidad: "Argentina",
    edad: 45,
    alimentacion: "Diabético",
    voucher: "V-2024-002",
    contactado: false
  },
  {
    id: "P-004",
    nombre: "Elena Martínez Silva",
    email: "elena.martinez@email.com",
    telefono: "+56 9 7654 3211",
    nacionalidad: "Argentina",
    edad: 42,
    alimentacion: "Celiaco",
    voucher: "V-2024-002",
    contactado: false
  },
  {
    id: "P-005",
    nombre: "Ana López Vargas",
    email: "ana.lopez@email.com",
    telefono: "+56 9 6543 2109",
    nacionalidad: "Peruana",
    edad: 29,
    alimentacion: "Vegano",
    voucher: "V-2024-003",
    contactado: true,
    fechaContacto: "2024-01-16"
  },
  {
    id: "P-006",
    nombre: "David Wilson",
    email: "david.wilson@email.com",
    telefono: "+1 555 123 4567",
    nacionalidad: "Estadounidense",
    edad: 52,
    alimentacion: "Sin Restricciones",
    voucher: "V-2024-004",
    contactado: false
  },
  {
    id: "P-007",
    nombre: "Carmen Ruiz Morales",
    email: "carmen.ruiz@email.com",
    telefono: "+56 9 5432 1098",
    nacionalidad: "Española",
    edad: 38,
    alimentacion: "Vegetariano",
    voucher: "V-2024-005",
    contactado: true,
    fechaContacto: "2024-01-18"
  }
];

// Data fake - Tours
export const toursData: Tour[] = [
  {
    id: "T-001",
    nombre: "Valle de la Luna",
    fecha: "2024-01-20",
    tipo: "Tour",
    participantes: 4,
    capacidad: 8,
    guia: "Carlos Silva",
    conductor: "Juan Pérez",
    vehiculo: "Minibús Mercedes",
    estado: "Programado",
    horaInicio: "08:00",
    horaFin: "18:00"
  },
  {
    id: "T-002",
    nombre: "Torres del Paine",
    fecha: "2024-01-21",
    tipo: "Paquete",
    participantes: 6,
    capacidad: 12,
    guia: "Patricia Rojas",
    conductor: "Miguel Torres",
    vehiculo: "Van Ford Transit",
    estado: "Programado",
    horaInicio: "09:00",
    horaFin: "19:00"
  },
  {
    id: "T-003",
    nombre: "Geysers del Tatio",
    fecha: "2024-01-19",
    tipo: "Tour",
    participantes: 8,
    capacidad: 8,
    guia: "Carlos Silva",
    conductor: "Juan Pérez",
    vehiculo: "Minibús Mercedes",
    estado: "En Curso",
    horaInicio: "05:00",
    horaFin: "16:00"
  },
  {
    id: "T-004",
    nombre: "Salar de Atacama",
    fecha: "2024-01-18",
    tipo: "Tour",
    participantes: 6,
    capacidad: 10,
    guia: "Patricia Rojas",
    conductor: "Miguel Torres",
    vehiculo: "Van Ford Transit",
    estado: "Finalizado",
    horaInicio: "14:00",
    horaFin: "20:00"
  }
];

// Data fake - Guías y Conductores
export const guiasConductoresData: GuiaConductor[] = [
  {
    id: "GC-001",
    nombre: "Carlos Silva Ramírez",
    tipo: "Ambos",
    telefono: "+56 9 8888 1111",
    idiomas: ["Español", "Inglés", "Francés"],
    disponible: true,
    calificacion: 4.8,
    toursAsignados: 12
  },
  {
    id: "GC-002",
    nombre: "Patricia Rojas González",
    tipo: "Guía",
    telefono: "+56 9 7777 2222",
    idiomas: ["Español", "Inglés", "Alemán", "Portugués"],
    disponible: true,
    calificacion: 4.9,
    toursAsignados: 15
  },
  {
    id: "GC-003",
    nombre: "Juan Pérez Morales",
    tipo: "Conductor",
    telefono: "+56 9 6666 3333",
    idiomas: ["Español"],
    disponible: false,
    calificacion: 4.7,
    toursAsignados: 8
  },
  {
    id: "GC-004",
    nombre: "Miguel Torres López",
    tipo: "Conductor",
    telefono: "+56 9 5555 4444",
    idiomas: ["Español", "Inglés"],
    disponible: true,
    calificacion: 4.6,
    toursAsignados: 10
  },
  {
    id: "GC-005",
    nombre: "Andrea Morales Soto",
    tipo: "Guía",
    telefono: "+56 9 4444 5555",
    idiomas: ["Español", "Inglés", "Italiano"],
    disponible: true,
    calificacion: 4.8,
    toursAsignados: 9
  }
];

// Data fake - Recepciones
export const recepcionesData: Recepcion[] = [
  {
    id: "REC-001",
    fechaRecepcion: "2024-01-10",
    empresaOrigen: "Atacama Tours",
    contactoOrigen: "contacto@atacamatours.cl",
    servicio: "Valle de la Luna + Cena",
    pax: 4,
    fechaServicio: "2024-01-20",
    montoRecibido: 320000,
    comision: 32000,
    estadoPago: "Pagado",
    estadoTraspaso: "Confirmado"
  },
  {
    id: "REC-002",
    fechaRecepcion: "2024-01-12",
    empresaOrigen: "Patagonia Experience",
    contactoOrigen: "ventas@patagoniaexp.cl",
    servicio: "Torres del Paine 3D/2N",
    pax: 6,
    fechaServicio: "2024-01-25",
    montoRecibido: 1320000,
    comision: 132000,
    estadoPago: "Pendiente",
    estadoTraspaso: "Recibido"
  },
  {
    id: "REC-003",
    fechaRecepcion: "2024-01-15",
    empresaOrigen: "Desert Adventures",
    contactoOrigen: "info@desertadv.cl",
    servicio: "Geysers + Termas",
    pax: 8,
    fechaServicio: "2024-01-22",
    montoRecibido: 1200000,
    comision: 120000,
    estadoPago: "Atrasado",
    estadoTraspaso: "En Tránsito"
  }
];

// Data fake - Traspasos Enviados
export const traspasosEnviadosData: TraspasoEnviado[] = [
  {
    id: "ENV-001",
    fechaEnvio: "2024-01-08",
    empresaDestino: "Andes Expeditions",
    contactoDestino: "ops@andesexp.cl",
    servicio: "Salar de Uyuni 2D/1N",
    pax: 3,
    fechaServicio: "2024-01-24",
    montoEnviado: 450000,
    comision: 45000,
    estadoPago: "Pagado",
    estadoTraspaso: "Completado"
  },
  {
    id: "ENV-002",
    fechaEnvio: "2024-01-11",
    empresaDestino: "Volcano Tours",
    contactoDestino: "reservas@volcano.cl",
    servicio: "Ascensión Volcán Villarrica",
    pax: 2,
    fechaServicio: "2024-01-28",
    montoEnviado: 280000,
    comision: 28000,
    estadoPago: "Pendiente",
    estadoTraspaso: "En Proceso"
  },
  {
    id: "ENV-003",
    fechaEnvio: "2024-01-13",
    empresaDestino: "Glacial Adventures",
    contactoDestino: "booking@glacial.cl",
    servicio: "Navegación Glaciar Grey",
    pax: 5,
    fechaServicio: "2024-01-30",
    montoEnviado: 875000,
    comision: 87500,
    estadoPago: "Atrasado",
    estadoTraspaso: "Enviado"
  }
];

// Data fake - Tours Creados
export const toursCreados: TourCreado[] = [
  {
    id: "TOUR-001",
    nombre: "Valle de la Luna Clásico",
    tipo: "Tour",
    duracion: "10 horas",
    precioAdulto: 80000,
    precioNino: 60000,
    precioAdultoMayor: 70000,
    traspasoAdulto: 65000,
    traspasoNino: 50000,
    traspasoAdultoMayor: 58000,
    entradaAdulto: 15000,
    entradaNino: 8000,
    entradaAdultoMayor: 12000,
    horaInicio: "08:00",
    horaTermino: "18:00",
    estado: "Activo",
    publicadoWeb: true,
    fechaCreacion: "2024-01-10",
    detalle: "Excursión completa por el Valle de la Luna con guía especializado, incluye transporte, almuerzo y entrada al parque. Recorrido por las formaciones rocosas más espectaculares del desierto de Atacama.",
    recomendaciones: "Llevar protector solar, sombrero, agua y calzado cómodo. Recomendamos ropa liviana para el día y abrigo para la noche."
  },
  {
    id: "TOUR-002",
    nombre: "Torres del Paine Completo",
    tipo: "Paquete",
    duracion: "3 días / 2 noches",
    precioAdulto: 220000,
    precioNino: 180000,
    precioAdultoMayor: 200000,
    traspasoAdulto: 190000,
    traspasoNino: 155000,
    traspasoAdultoMayor: 175000,
    entradaAdulto: 25000,
    entradaNino: 15000,
    entradaAdultoMayor: 20000,
    horaInicio: "09:00",
    horaTermino: "19:00",
    estado: "Activo",
    publicadoWeb: true,
    fechaCreacion: "2024-01-08",
    detalle: "Paquete completo de 3 días explorando el Parque Nacional Torres del Paine. Incluye alojamiento, todas las comidas, transporte especializado, guía bilingüe y entradas al parque.",
    recomendaciones: "Traer ropa de trekking, calzado de montaña, cortavientos impermeable. El clima puede cambiar rápidamente."
  },
  {
    id: "TOUR-003",
    nombre: "Geysers del Tatio Amanecer",
    tipo: "Tour",
    duracion: "11 horas",
    precioAdulto: 150000,
    precioNino: 120000,
    precioAdultoMayor: 135000,
    traspasoAdulto: 125000,
    traspasoNino: 100000,
    traspasoAdultoMayor: 115000,
    entradaAdulto: 20000,
    entradaNino: 12000,
    entradaAdultoMayor: 16000,
    horaInicio: "05:00",
    horaTermino: "16:00",
    estado: "Borrador",
    publicadoWeb: false,
    fechaCreacion: "2024-01-15",
    detalle: "Experiencia única visitando los geysers más altos del mundo al amanecer. Incluye desayuno en el sitio, baño en aguas termales naturales y visita a pueblos altiplánicos.",
    recomendaciones: "Salida muy temprana. Llevar ropa muy abrigada, guantes, gorro. Desayuno incluido. No recomendado para personas con problemas cardíacos debido a la altitud (4320m)."
  },
  {
    id: "TOUR-004",
    nombre: "Salar de Atacama Atardecer",
    tipo: "Tour",
    duracion: "8 horas",
    precioAdulto: 95000,
    precioNino: 75000,
    precioAdultoMayor: 85000,
    traspasoAdulto: 80000,
    traspasoNino: 65000,
    traspasoAdultoMayor: 72000,
    entradaAdulto: 18000,
    entradaNino: 10000,
    entradaAdultoMayor: 14000,
    horaInicio: "14:00",
    horaTermino: "22:00",
    estado: "Activo",
    publicadoWeb: true,
    fechaCreacion: "2024-01-12",
    detalle: "Tour vespertino por el Salar de Atacama visitando las Lagunas Cejar, Ojos del Salar y Laguna Tebinquinche para el atardecer. Incluye flotación en aguas salinas.",
    recomendaciones: "Llevar traje de baño, toalla, sandalias para el agua salada. Protector solar biodegradable obligatorio."
  }
];

// Funciones helper para estadísticas
export const getVouchersStats = () => {
  const total = vouchersData.length;
  const confirmados = vouchersData.filter(v => v.estado === "Confirmado").length;
  const pendientes = vouchersData.filter(v => v.estado === "Pendiente").length;
  const montoTotal = vouchersData.reduce((sum, v) => sum + v.total, 0);
  const montoPagado = vouchersData.reduce((sum, v) => sum + v.pagado, 0);
  
  return {
    total,
    confirmados,
    pendientes,
    montoTotal,
    montoPagado,
    montoPendiente: montoTotal - montoPagado
  };
};

export const getParticipantesStats = () => {
  const total = participantesData.length;
  const contactados = participantesData.filter(p => p.contactado).length;
  const noContactados = total - contactados;
  const nacionalidades = [...new Set(participantesData.map(p => p.nacionalidad))].length;
  
  return {
    total,
    contactados,
    noContactados,
    nacionalidades
  };
};

export const getToursStats = () => {
  const total = toursData.length;
  const programados = toursData.filter(t => t.estado === "Programado").length;
  const enCurso = toursData.filter(t => t.estado === "En Curso").length;
  const finalizados = toursData.filter(t => t.estado === "Finalizado").length;
  const ocupacionPromedio = Math.round(
    toursData.reduce((sum, t) => sum + (t.participantes / t.capacidad) * 100, 0) / total
  );
  
  return {
    total,
    programados,
    enCurso,
    finalizados,
    ocupacionPromedio
  };
};
