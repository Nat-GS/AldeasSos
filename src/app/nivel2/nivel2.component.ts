import { Component } from '@angular/core';

@Component({
  selector: 'app-nivel2',
  templateUrl: './nivel2.component.html',
  styleUrls: ['./nivel2.component.css']
})
export class Nivel2Component {
  messages: { title: string; content: string }[] = [
    {
      title: 'Mensaje 1',
      content: '<p><strong>1. Suma de fracciones homogéneas:</strong></p>' +
        '<p>Pingo quiere compartir sus hallazgos con sus amigos. Si tiene 3/8 de un cofre de tesoros lleno de conchas y 1/8 de otro cofre lleno de piedras preciosas, ¿cuántas fracciones de cofres tiene en total?</p>'+
        '<img src="assets/images/nivel2/ejercicio1.png" alt="1" ">'
    },
    // Define los demás mensajes aquí de la misma manera
  ];

  currentIndex: number = 0;
  currentMessage = this.messages[this.currentIndex];

  previous() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.currentMessage = this.messages[this.currentIndex];
    }
  }

  next() {
    if (this.currentIndex < this.messages.length - 1) {
      this.currentIndex++;
      this.currentMessage = this.messages[this.currentIndex];
    } else if (this.currentIndex === this.messages.length - 1) {
      alert('2 + 2 es 4');
    }
  }
}
