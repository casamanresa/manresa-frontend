export interface RetreatActivity {
  date: string;
  name: string;
}

export interface RetreatMonth {
  name: string;
  activities: RetreatActivity[];
}

export const RETREATS: RetreatMonth[] = [
  {
    name: "Enero",
    activities: [
      { date: "2–4", name: "CERRADO" },
      { date: "9–11", name: "CERRADO" },
      { date: "16–18", name: "Encuentro con Jesús" },
      { date: "23–25", name: "DISPONIBLE" },
      { date: "25", name: "Jornada de Auxiliares" },
      { date: "30 ene–1 feb", name: "DISPONIBLE" },
    ],
  },
  {
    name: "Febrero",
    activities: [
      { date: "5–7", name: "RESERVADA" },
      { date: "6–8", name: "Ejercicios Espirituales: Introducción (P. Miguel Claudio)" },
      { date: "9–13", name: "RESERVADA" },
      { date: "13–15", name: "RESERVADA" },
      { date: "20–22", name: "Diálogo Matrimonial y Taller de novios (Seguimiento: 1 de marzo)" },
      { date: "27 feb–1 mar", name: "RESERVADA" },
    ],
  },
  {
    name: "Marzo",
    activities: [
      { date: "6–8", name: "Los Grados de Oración (P. Yoan Reyes)" },
      { date: "13–15", name: "Sanación en Cuaresma" },
      { date: "20–22", name: "DISPONIBLE" },
      { date: "27–29", name: "DISPONIBLE" },
    ],
  },
  {
    name: "Abril",
    activities: [
      { date: "3–5", name: "Semana Santa (con Parroquia San José)" },
      { date: "10–12", name: "Diálogo Matrimonial y Taller de novios (Seguimiento: 26 de abril)" },
      { date: "17–19", name: "RESERVADA" },
      { date: "17–26", name: "RESERVADA" },
      { date: "24–26", name: "Todo Incluido para Jóvenes" },
    ],
  },
  {
    name: "Mayo",
    activities: [
      { date: "1–3", name: "DISPONIBLE" },
      { date: "8–10", name: "DISPONIBLE (Día de las Madres)" },
      { date: "15–17", name: "Sanación en Pentecostés" },
      { date: "22–24", name: "DISPONIBLE (Día de Pentecostés)" },
      { date: "29–31", name: "DISPONIBLE" },
    ],
  },
  {
    name: "Junio",
    activities: [
      { date: "5–7", name: "Diálogo Matrimonial y Taller de novios (Seguimiento: 6 de septiembre)" },
      { date: "12–14", name: "DISPONIBLE" },
      { date: "19–21", name: "DISPONIBLE (Día de los Padres)" },
      { date: "26–28", name: "Retiro para varones" },
    ],
  },
  { name: "Julio", activities: [{ date: "", name: "CERRADO" }] },
  {
    name: "Agosto",
    activities: [
      { date: "31 jul–2 ago", name: "Diálogo Matrimonial y Taller de novios (Seguimiento: 6 de septiembre)" },
      { date: "2–7", name: "Ejercicios Espirituales: semana de profundización, método ignaciano (P. Miguel Claudio)" },
      { date: "7–9", name: "Encontrando tu luz interior con Cristo" },
      { date: "14–16", name: "DISPONIBLE" },
      { date: "21–23", name: "DISPONIBLE" },
      { date: "28–30", name: "RESERVADA" },
    ],
  },
  {
    name: "Septiembre",
    activities: [
      { date: "4–6", name: "DISPONIBLE" },
      { date: "11–13", name: "La Divina Misericordia" },
      { date: "18–20", name: "Divorciados en nueva unión" },
      { date: "25–27", name: "Todo Incluido para Jóvenes + Las Moradas del Castillo interior de Santa Teresa (P. Yoan Reyes)" },
    ],
  },
  {
    name: "Octubre",
    activities: [
      { date: "2–4", name: "Retiro para Auxiliares + Ejercicios Espirituales Parte III: método Ignaciano (P. Miguel Claudio)" },
      { date: "9–11", name: "DISPONIBLE" },
      { date: "16–18", name: "Diálogo Matrimonial y Taller de novios" },
      { date: "23–25", name: "DISPONIBLE" },
      { date: "30 oct–1 nov", name: "DISPONIBLE" },
    ],
  },
  {
    name: "Noviembre",
    activities: [
      { date: "6–8", name: "DISPONIBLE" },
      { date: "13–15", name: "DISPONIBLE" },
      { date: "20–22", name: "Retiro para damas" },
      { date: "27–29", name: "DISPONIBLE (Acción de Gracias)" },
    ],
  },
  {
    name: "Diciembre",
    activities: [
      { date: "4–6", name: "Diálogo Matrimonial y Taller de novios" },
      { date: "11–13", name: "Sanación en Adviento" },
      { date: "18–20", name: "DISPONIBLE" },
      { date: "25–27", name: "CERRADO" },
      { date: "27–29", name: "Navidad Juvenil" },
    ],
  },
];
