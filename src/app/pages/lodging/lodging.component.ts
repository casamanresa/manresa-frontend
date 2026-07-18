import { NgClass, NgFor, NgIf } from "@angular/common";
import { Component, HostListener } from "@angular/core";
import { FormsModule } from "@angular/forms";

interface LodgingPhoto {
  src: string;
  alt: string;
  label: string;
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
    "https://docs.google.com/forms/d/e/1FAIpQLSfS4XhXksIrcM1-W1rYybuGz2UqAg8cz85To8bh_Kmft-_zgA/formResponse";
  private readonly ENTRY_RETIRO = "entry.2129786749";
  private readonly ENTRY_NOMBRE = "entry.1425162988";
  private readonly ENTRY_APELLIDO = "entry.1174275998";
  private readonly ENTRY_EDAD = "entry.914659150";
  private readonly ENTRY_TELEFONO = "entry.1490531259";
  private readonly ENTRY_PAGARA = "entry.548100476";
  private readonly ENTRY_PRECIO = "entry.2137962994";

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

  submitReservation(): void {
    if (this.isSubmitting) return;

    this.isSubmitting = true;
    const details =
      `Hospedaje: ${this.reservation.checkIn} al ${this.reservation.checkOut}` +
      ` · ${this.reservation.guests} huésped(es)`;
    const formData = new FormData();
    formData.append(this.ENTRY_RETIRO, details);
    formData.append(this.ENTRY_NOMBRE, this.reservation.firstName);
    formData.append(this.ENTRY_APELLIDO, this.reservation.lastName);
    formData.append(this.ENTRY_EDAD, "No aplica");
    formData.append(this.ENTRY_TELEFONO, this.reservation.phone);
    formData.append(this.ENTRY_PAGARA, "No");
    formData.append(this.ENTRY_PRECIO, "$25 por persona por noche");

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
      })
      .catch(() => {
        alert("No se pudo enviar la solicitud. Intenta nuevamente.");
      })
      .finally(() => {
        this.isSubmitting = false;
      });
  }
}
