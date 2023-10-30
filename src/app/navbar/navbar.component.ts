import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  @Input() navbarText: string='';
  isSoundOn: boolean = true; // Inicialmente el sonido está activado
  audioElement: HTMLAudioElement;

  constructor() {
    // Inicializa el elemento de audio con el sonido que desees reproducir
    this.audioElement = new Audio('ruta/sonido.mp3'); // Reemplaza 'ruta/sonido.mp3' con la ubicación de tu archivo de sonido
  }

  toggleSound() {
    if (this.isSoundOn) {
      this.audioElement.pause(); // Pausa el sonido
    } else {
      this.audioElement.play(); // Reproduce el sonido
    }
    this.isSoundOn = !this.isSoundOn; // Cambia el estado del sonido
  }
}
