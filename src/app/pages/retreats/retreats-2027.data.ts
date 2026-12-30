// Fuente: src/assets/manresa-2027-calendario.jpeg.
// Se conserva el orden del impreso. Ninguna fila autoriza reservas o inscripciones.
type Day = `2027-${number}-${number}`;

type Interval = { start: Day; end: Day; followUp?: Day };
type CalendarEntry =
  | (Interval & { status: "DISPONIBLE" | "RESERVADA" | "CERRADO"; text?: string })
  | (Interval & { status: "Actividad"; text: string })
  // Sin intervalo operativo para los textos generales y las fechas en duda.
  | { printedDate: string; status: "RESERVADA" | "CERRADO (PARCIAL)" }
  | { printedDate: string; status: "Aviso"; text: string };

interface CalendarMonth {
  month: string;
  entries: readonly CalendarEntry[];
}

const couples = "Diálogo Matrimonial y Taller de novios";
const christmas = "Manresa iluminada en la Navidad";

export const RETREATS_2027: readonly CalendarMonth[] = [
  {
    month: "Enero",
    entries: [
      { start: "2027-01-01", end: "2027-01-03", status: "CERRADO" },
      { start: "2027-01-08", end: "2027-01-10", status: "DISPONIBLE" },
      { start: "2027-01-10", end: "2027-01-10", status: "Actividad", text: "Jornada de Auxiliares" },
      { start: "2027-01-12", end: "2027-01-17", status: "RESERVADA" },
      { start: "2027-01-15", end: "2027-01-17", status: "RESERVADA" },
      { start: "2027-01-22", end: "2027-01-24", status: "Actividad", text: "Su amor me encontró" },
      { start: "2027-01-29", end: "2027-01-31", status: "RESERVADA" },
    ],
  },
  {
    month: "Febrero",
    entries: [
      { start: "2027-02-05", end: "2027-02-07", status: "RESERVADA" },
      { start: "2027-02-12", end: "2027-02-14", status: "Actividad", text: couples, followUp: "2027-02-28" },
      {
        start: "2027-02-19", end: "2027-02-21", status: "Actividad",
        text: "Ejercicios Espirituales · Introducción (P. Miguel Claudio) + Los Grados de oración (P. Reyes)",
      },
      { start: "2027-02-26", end: "2027-02-28", status: "RESERVADA" },
    ],
  },
  {
    month: "Marzo",
    entries: [
      { start: "2027-03-05", end: "2027-03-07", status: "RESERVADA" },
      { start: "2027-03-12", end: "2027-03-14", status: "Actividad", text: "Detente y regresa a mí (Cuaresma)" },
      // El impreso muestra este cruce. No inferir fechas de reserva.
      { printedDate: "10–27", status: "RESERVADA" },
      { start: "2027-03-22", end: "2027-03-28", status: "Actividad", text: "Semana Santa (con Parroquia San José)" },
    ],
  },
  {
    month: "Abril",
    entries: [
      { start: "2027-04-02", end: "2027-04-04", status: "Actividad", text: "Retiro para varones" },
      { start: "2027-04-09", end: "2027-04-11", status: "Actividad", text: couples, followUp: "2027-04-25" },
      { start: "2027-04-16", end: "2027-04-18", status: "DISPONIBLE" },
      { start: "2027-04-23", end: "2027-04-25", status: "Actividad", text: "Todo incluido (para jóvenes de 15–20 años)" },
    ],
  },
  {
    month: "Mayo",
    entries: [
      { start: "2027-04-30", end: "2027-05-02", status: "DISPONIBLE" },
      { start: "2027-05-07", end: "2027-05-09", status: "DISPONIBLE", text: "Día de las madres" },
      { start: "2027-05-14", end: "2027-05-16", status: "DISPONIBLE", text: "Día de Pentecostés" },
      { start: "2027-05-21", end: "2027-05-23", status: "Actividad", text: "Fuego que renueva (Pentecostés)" },
      {
        start: "2027-05-23", end: "2027-05-28", status: "Actividad",
        text: "Ejercicios Espirituales · Semana de profundización, método ignaciano (P. Miguel Claudio)",
      },
      { start: "2027-05-28", end: "2027-05-30", status: "DISPONIBLE" },
    ],
  },
  {
    month: "Junio",
    entries: [
      { start: "2027-06-04", end: "2027-06-06", status: "Actividad", text: couples },
      { start: "2027-06-11", end: "2027-06-13", status: "DISPONIBLE" },
      { start: "2027-06-18", end: "2027-06-20", status: "DISPONIBLE", text: "Día de los padres" },
      { start: "2027-06-25", end: "2027-06-27", status: "DISPONIBLE" },
    ],
  },
  {
    month: "Julio",
    entries: [{ printedDate: "Julio", status: "CERRADO (PARCIAL)" }],
  },
  {
    month: "Agosto",
    entries: [
      { start: "2027-07-30", end: "2027-08-01", status: "DISPONIBLE" },
      { start: "2027-08-06", end: "2027-08-08", status: "Actividad", text: couples, followUp: "2027-08-22" },
      { start: "2027-08-13", end: "2027-08-15", status: "Actividad", text: "Despertar a la luz" },
      { start: "2027-08-20", end: "2027-08-22", status: "DISPONIBLE" },
      { start: "2027-08-27", end: "2027-08-29", status: "RESERVADA" },
    ],
  },
  {
    month: "Septiembre",
    entries: [
      { start: "2027-09-03", end: "2027-09-05", status: "DISPONIBLE" },
      {
        start: "2027-09-10", end: "2027-09-12", status: "Actividad",
        text: "La sabiduría del Diario: Secretos de la Misericordia",
      },
      { start: "2027-09-17", end: "2027-09-19", status: "Actividad", text: "Divorciados en nueva unión" },
      {
        start: "2027-09-24", end: "2027-09-26", status: "Actividad",
        text: "Las Moradas del Castillo interior de Sta. Teresa (P. Reyes)",
      },
    ],
  },
  {
    month: "Octubre",
    entries: [
      { start: "2027-10-01", end: "2027-10-03", status: "Actividad", text: "Retiro para Auxiliares" },
      { start: "2027-10-08", end: "2027-10-10", status: "DISPONIBLE" },
      {
        start: "2027-10-15", end: "2027-10-17", status: "Actividad",
        text: "Ejercicios Espirituales · Introducción (P. Miguel Claudio)",
      },
      { start: "2027-10-22", end: "2027-10-24", status: "Actividad", text: "Todo incluido VIP (para jóvenes de 15–20 años)" },
      { start: "2027-10-29", end: "2027-10-31", status: "Actividad", text: couples },
    ],
  },
  {
    month: "Noviembre",
    entries: [
      { start: "2027-11-05", end: "2027-11-07", status: "DISPONIBLE" },
      { start: "2027-11-12", end: "2027-11-14", status: "DISPONIBLE" },
      { start: "2027-11-19", end: "2027-11-21", status: "Actividad", text: "Retiro para damas" },
      { start: "2027-11-26", end: "2027-11-28", status: "DISPONIBLE", text: "Acción de gracias" },
      { start: "2027-11-27", end: "2027-11-28", status: "Actividad", text: "Apertura · " + christmas },
    ],
  },
  {
    month: "Diciembre",
    entries: [
      { printedDate: "Sábados y domingos", status: "Aviso", text: christmas },
      { start: "2027-12-03", end: "2027-12-05", status: "Actividad", text: couples },
      {
        start: "2027-12-10", end: "2027-12-12", status: "Actividad",
        text: "La promesa: El regalo que esperamos (Adviento)",
      },
      { start: "2027-12-17", end: "2027-12-19", status: "DISPONIBLE" },
      { start: "2027-12-24", end: "2027-12-26", status: "CERRADO" },
      { start: "2027-12-26", end: "2027-12-28", status: "Actividad", text: "Navidad Juvenil" },
      { start: "2027-12-26", end: "2027-12-26", status: "Actividad", text: "Clausura · " + christmas },
    ],
  },
];

// Días del calendario local, sin convertirlos a la zona horaria del navegador.
function dayAndMonth(date: Day): string {
  const month = RETREATS_2027[Number(date.slice(5, 7)) - 1].month;
  return `${Number(date.slice(8))} de ${month.toLowerCase()}`;
}

function dateLabel(entry: CalendarEntry): string {
  if ("printedDate" in entry) return entry.printedDate;
  const { start, end } = entry;
  if (start.slice(5, 7) !== end.slice(5, 7)) {
    return `${dayAndMonth(start)} – ${dayAndMonth(end)}`;
  }
  const first = Number(start.slice(8));
  return start === end ? String(first) : `${first}–${Number(end.slice(8))}`;
}

function description(entry: CalendarEntry): string {
  if (entry.status === "Actividad" || entry.status === "Aviso") {
    const followUp = "followUp" in entry && entry.followUp;
    return followUp ? `${entry.text} (Seguimiento: ${dayAndMonth(followUp)})` : entry.text;
  }
  return "text" in entry && entry.text ? `${entry.status} (${entry.text})` : entry.status;
}

export const SUMMARY_2027 = RETREATS_2027.map(({ month, entries }) => ({
  month,
  entries: entries.map(entry => ({
    date: dateLabel(entry),
    description: description(entry),
  })),
}));
