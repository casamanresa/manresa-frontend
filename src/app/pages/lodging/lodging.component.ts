import { NgClass, NgFor, NgIf } from "@angular/common";
import { Component, HostListener } from "@angular/core";

interface LodgingPhoto {
  src: string;
  alt: string;
  label: string;
}

@Component({
  selector: "app-lodging",
  standalone: true,
  imports: [NgClass, NgFor, NgIf],
  templateUrl: "./lodging.component.html",
  styleUrl: "./lodging.component.scss",
})
export class LodgingComponent {
  selectedPhoto: LodgingPhoto | null = null;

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
  closePhoto(): void {
    this.selectedPhoto = null;
  }
}
