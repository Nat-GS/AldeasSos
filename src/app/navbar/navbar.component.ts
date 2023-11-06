import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  @Input() navbarText: string='';
  isSoundOn: boolean = true; 
  audioElement: HTMLAudioElement;

  constructor() {
    this.audioElement = new Audio('../../assets/sounds/Fortnite-Coral-Chorus-Lobby-Music.mp3'); 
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
