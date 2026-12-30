import { RETREATS_2027 as months } from "./retreats-2027.data";

describe("Casa Manresa · lectura del calendario 2027", () => {
  const entries = months.flatMap(month => month.entries);
  const intervals = entries.flatMap(entry => "start" in entry ? [entry] : []);

  it("conserva los doce bloques del impreso, sus renglones y estados", () => {
    expect(months.map(m => m.month)).toEqual([
      "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
      "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
    ]);
    expect(months.map(m => m.entries.length)).toEqual([7, 4, 4, 4, 6, 4, 1, 5, 4, 5, 5, 7]);
    const counts: Record<string, number> = {};
    for (const entry of entries) {
      counts[entry.status] = (counts[entry.status] ?? 0) + 1;
      if (entry.status === "Actividad") expect(entry.text?.trim()).toBeTruthy();
    }
    expect(counts).toEqual({
      DISPONIBLE: 17, RESERVADA: 8, CERRADO: 2, "CERRADO (PARCIAL)": 1, Actividad: 27, Aviso: 1,
    });
  });

  it("solo asigna fechas completas, válidas y ordenadas a los intervalos legibles", () => {
    expect(intervals.length).toBe(53);
    for (const item of intervals) {
      for (const day of [item.start, item.end, item.followUp]) {
        if (!day) continue;
        expect(day).toMatch(/^2027-\d{2}-\d{2}$/);
        expect(new Date(day + "T00:00:00Z").toISOString().slice(0, 10)).toBe(day);
      }
      expect(item.start <= item.end).toBeTrue();
      if (item.followUp) expect(item.followUp > item.end).toBeTrue();
    }
  });

  it("mantiene el inicio real de los dos tramos que cruzan de mes", () => {
    const crossings = intervals.flatMap(i => i.start.slice(0, 7) !== i.end.slice(0, 7) ? [i] : []);
    expect(crossings.map(i => months.find(m => m.entries[0] === i)?.month)).toEqual(["Mayo", "Agosto"]);
    expect(crossings.map(i => [i.start, i.end, i.status])).toEqual([
      ["2027-04-30", "2027-05-02", "DISPONIBLE"],
      ["2027-07-30", "2027-08-01", "DISPONIBLE"],
    ]);
  });

  it("mantiene los seguimientos vinculados a su taller", () => {
    const followUps = intervals.flatMap(i => i.followUp ? [[i.start, i.followUp]] : []);
    expect(followUps).toEqual([
      ["2027-02-12", "2027-02-28"], ["2027-04-09", "2027-04-25"], ["2027-08-06", "2027-08-22"],
    ]);
  });

  it("no inventa fechas operativas para marzo, el cierre parcial o el aviso navideño", () => {
    const undated = entries.flatMap(e => "printedDate" in e ? [[e.printedDate, e.status]] : []);
    expect(undated).toEqual([
      ["10–27", "RESERVADA"], ["Julio", "CERRADO (PARCIAL)"], ["Sábados y domingos", "Aviso"],
    ]);
  });

  it("conserva los cruces del impreso sin fusionar periodos ni cancelar seguimientos", () => {
    const shared: string[] = [];
    for (const [index, a] of intervals.entries()) {
      for (const b of intervals.slice(index + 1)) {
        const overlap = a.start <= b.end && b.start <= a.end;
        if (overlap) shared.push(b.start);
        if (a.followUp && b.start <= a.followUp && a.followUp <= b.end) shared.push(a.followUp);
      }
    }
    expect(shared).toEqual([
      "2027-01-10", "2027-01-15", "2027-02-28", "2027-04-25",
      "2027-05-23", "2027-05-28", "2027-08-22", "2027-11-27",
      "2027-12-26", "2027-12-26", "2027-12-26",
    ]);
  });
});
