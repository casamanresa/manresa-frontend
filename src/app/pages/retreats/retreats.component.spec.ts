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

  it('keeps all twelve months of the 2026 summary visible and separate', () => {
    const page: HTMLElement = fixture.nativeElement;
    expect(page.querySelector('h3')?.textContent).toContain('Resumen por mes de 2026');
    expect(page.querySelectorAll('h4').length).toBe(12);
  });
});
