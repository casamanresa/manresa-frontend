import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RetreatsComponent } from './retreats.component';

describe('RetreatsComponent', () => {
  let component: RetreatsComponent;
  let fixture: ComponentFixture<RetreatsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RetreatsComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RetreatsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('opens the matching 2027 original for each calendar image', () => {
    const page: HTMLElement = fixture.nativeElement;
    const buttons = page.querySelectorAll<HTMLButtonElement>('button[aria-haspopup="dialog"]');
    const images = ['assets/manresa-2027-portada.jpeg', 'assets/manresa-2027-calendario.jpeg'];
    spyOn(history, 'pushState');

    expect(page.querySelector('h2')?.textContent).toContain('Calendario de Retiros 2027');
    expect(buttons.length).toBe(images.length);
    buttons.forEach((button, index) => {
      expect(button.querySelector('img')?.getAttribute('src')).toBe(images[index]);
      button.click();
      const dialog = page.querySelector<HTMLDialogElement>('dialog[open]')!;
      expect(dialog.querySelector('img')?.getAttribute('src')).toBe(images[index]);
      expect(dialog.querySelector('a')?.getAttribute('href')).toBe(images[index]);
      dialog.querySelector('button')!.click();
      expect(dialog.open).toBeFalse();
    });
  });

  it('displays 2027 as information only, even for dates marked DISPONIBLE', () => {
    const page: HTMLElement = fixture.nativeElement;
    const section = page.querySelector('section[aria-labelledby="resumen-2027"]')!;
    expect(section.querySelector('p')?.textContent).toContain('Confirma las fechas y la disponibilidad con Casa Manresa');
    expect(section.querySelectorAll('h4').length).toBe(12);
    expect(section.querySelectorAll('li').length).toBe(56);
    expect(section.textContent?.match(/DISPONIBLE/g)?.length).toBe(17);
    expect(section.textContent).not.toContain('Finalizado');
    expect(section.querySelector('button, a, form, input, select, [role="button"]')).toBeNull();
  });

  it('keeps the 2027 dates and overlaps in print order, including follow-ups and notices', () => {
    const page: HTMLElement = fixture.nativeElement;
    const lists = page.querySelectorAll('section[aria-labelledby="resumen-2027"] ul');
    const rows = (month: number) => Array.from(lists[month - 1].querySelectorAll('li'),
      item => item.textContent!.trim());
    expect(rows(1).slice(3, 5)).toEqual(['12–17: RESERVADA', '15–17: RESERVADA']);
    expect(rows(2)[1]).toContain('(Seguimiento: 28 de febrero)');
    expect(rows(2)[2]).toContain('(P. Reyes)');
    expect(rows(3)[2]).toBe('10–27: RESERVADA');
    expect(rows(4)[1]).toContain('(Seguimiento: 25 de abril)');
    expect(rows(5)[0]).toBe('30 de abril – 2 de mayo: DISPONIBLE');
    expect(rows(7)).toEqual(['Julio: CERRADO (PARCIAL)']);
    expect(rows(8)[0]).toBe('30 de julio – 1 de agosto: DISPONIBLE');
    expect(rows(8)[1]).toContain('(Seguimiento: 22 de agosto)');
    expect(rows(9)[3]).toContain('(P. Reyes)');
    expect(rows(11)[3]).toBe('26–28: DISPONIBLE (Acción de gracias)');
    expect(rows(11)[4]).toContain('27–28: Apertura');
    expect(rows(12)[0]).toBe('Sábados y domingos: Manresa iluminada en la Navidad');
    expect(rows(12).slice(-3)).toEqual([
      '24–26: CERRADO', '26–28: Navidad Juvenil', '26: Clausura · Manresa iluminada en la Navidad',
    ]);
  });

  it('keeps all twelve months of the 2026 summary visible and separate, with the same layout for 2027', () => {
    const page: HTMLElement = fixture.nativeElement;
    const headings = page.querySelectorAll('h3');
    expect(headings[0].textContent).toContain('Resumen por mes de 2027');
    expect(headings[1].textContent).toContain('Resumen por mes de 2026');
    const current = headings[0].closest('section')!;
    const previous = headings[1].closest('section')!;
    expect(previous.hidden).toBeFalse();
    expect(current.hidden).toBeFalse();
    expect(previous.querySelectorAll('h4').length).toBe(12);
    expect(previous.querySelectorAll('li').length).toBe(55);
    expect(current.className).toBe(previous.className);
    for (const selector of ['div', 'h3', 'p', 'div > div', 'h4', 'ul', 'li', 'li > div', 'li span']) {
      expect(current.querySelector(selector)!.className)
        .withContext(selector).toBe(previous.querySelector(selector)!.className);
    }
  });
});
