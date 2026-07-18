import { NgClass, NgFor, NgIf } from "@angular/common";
import { Component, HostListener } from "@angular/core";
import { FormsModule } from "@angular/forms";

interface LodgingPhoto {
  src: string;
  alt: string;
  label: string;
}

interface Guest {
  name: string;
  age: number | null;
}

@Component({
  selector: "app-lodging",
  standalone: true,
  imports: [FormsModule, NgClass, NgFor, NgIf],
  templateUrl: "./lodging.component.html",
  styleUrl: "./lodging.component.scss",
})
export class LodgingComponent {
  private readonly FORM_ACTION =
    "https://docs.google.com/forms/d/e/1FAIpQLSd20z5HEO9DrY8ZK2zvwej63x_QUaAynIwywT2RVPHT3jfWmQ/formResponse";
  private readonly ENTRY_NOMBRE = "entry.1538883698";
  private readonly ENTRY_APELLIDO = "entry.1927716548";
  private readonly ENTRY_TELEFONO = "entry.1682951428";
  private readonly ENTRY_ENTRADA = "entry.2033341250";
  private readonly ENTRY_SALIDA = "entry.926327680";
  private readonly ENTRY_CANTIDAD = "entry.2076912046";
  private readonly ENTRY_HUESPEDES = "entry.962336681";

  selectedPhoto: LodgingPhoto | null = null;
  isReservationOpen = false;
  isSubmitting = false;
  minDate = new Date().toISOString().split("T")[0];
  reservation = {
    firstName: "",
    lastName: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  };
  guests: Guest[] = [{ name: "", age: null }];

  photos: LodgingPhoto[] = [
    {
      src: "assets/hospedaje-exterior.jpeg",
      alt: "Vista aérea de Casa Manresa en Aibonito",
      label: "Casa Manresa",
    },
    {
      src: "assets/hospedaje-habitacion.jpeg",
      alt: "Habitación con dos camas en Casa Manresa",
      label: "Habitación",
    },
    {
      src: "assets/hospedaje-bano.jpeg",
      alt: "Baño de una habitación de Casa Manresa",
      label: "Baño",
    },
  ];

  @HostListener("document:keydown.escape")
  closeOverlays(): void {
    this.selectedPhoto = null;
    this.isReservationOpen = false;
  }

  closePhoto(): void {
    this.selectedPhoto = null;
  }

  closeReservation(): void {
    this.isReservationOpen = false;
  }

  updateGuestCount(value: number | string): void {
    const count = Math.max(1, Math.min(20, Number(value) || 1));
    this.reservation.guests = count;

    while (this.guests.length < count) {
      this.guests.push({ name: "", age: null });
    }
    if (this.guests.length > count) {
      this.guests = this.guests.slice(0, count);
    }
  }

  private appendDate(
    formData: FormData,
    entry: string,
    isoDate: string
  ): void {
    const [year, month, day] = isoDate.split("-");
    formData.append(`${entry}_year`, year);
    formData.append(`${entry}_month`, month);
    formData.append(`${entry}_day`, day);
  }

  submitReservation(): void {
    if (this.isSubmitting) return;

    this.isSubmitting = true;
    const formData = new FormData();
    formData.append(this.ENTRY_NOMBRE, this.reservation.firstName);
    formData.append(this.ENTRY_APELLIDO, this.reservation.lastName);
    formData.append(this.ENTRY_TELEFONO, this.reservation.phone);
    this.appendDate(formData, this.ENTRY_ENTRADA, this.reservation.checkIn);
    this.appendDate(formData, this.ENTRY_SALIDA, this.reservation.checkOut);
    formData.append(this.ENTRY_CANTIDAD, String(this.reservation.guests));
    formData.append(
      this.ENTRY_HUESPEDES,
      this.guests
        .map(
          (guest, index) =>
            `${index + 1}. ${guest.name.trim()} — ${guest.age} años`
        )
        .join("\n")
    );

    fetch(this.FORM_ACTION, {
      method: "POST",
      mode: "no-cors",
      body: formData,
    })
      .then(() => {
        alert(
          "Solicitud enviada. Casa Manresa se comunicará contigo para confirmar la disponibilidad."
        );
        this.isReservationOpen = false;
        this.reservation = {
          firstName: "",
          lastName: "",
          phone: "",
          checkIn: "",
          checkOut: "",
          guests: 1,
        };
        this.guests = [{ name: "", age: null }];
      })
      .catch(() => {
        alert("No se pudo enviar la solicitud. Intenta nuevamente.");
      })
      .finally(() => {
        this.isSubmitting = false;
      });
  }
}
