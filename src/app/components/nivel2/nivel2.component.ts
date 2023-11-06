import { Component } from '@angular/core';

@Component({
  selector: 'app-nivel2',
  templateUrl: './nivel2.component.html',
  styleUrls: ['./nivel2.component.css']
})
export class Nivel2Component {
  messages: { title: string; content: string }[] = [
    {
      title: 'Problema 1',
      content: '<p><strong>1. Suma de fracciones homogéneas:</strong></p>' +
        '<p>Pingo quiere compartir sus hallazgos con sus amigos. Si tiene 3/8 de un cofre de tesoros lleno de conchas y 1/8 de otro cofre lleno de piedras preciosas, ¿cuántas fracciones de cofres tiene en total?</p>' +
        '<img src="assets/images/nivel2/ejercicio1.png" alt="1" ">' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 2',
      content: '<p><strong>2. Resta de fracciones homogéneas:</strong></p>' +
        '<p>Pingo tenía 5/6 de un mapa del tesoro, pero luego se le perdió una parte. Si ahora tiene 2/6 del mapa, ¿cuánto se perdió?</p>' +
        '' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 3',
      content: '<p><strong>3. Suma de fracciones heterogéneas:</strong></p>' +
        '<p>Pingo recogió 1/4 de un balde de estrellas de mar y 3/5 de un balde de conchas marinas. ¿Cuántas fracciones de un balde lleno tiene en total?</p>' +
        '' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 4',
      content: '<p><strong>4. Resta de fracciones heterogéneas:</strong></p>' +
        '<p>Pingo encontró 2/3 de una isla llena de tortugas, pero luego 1/4 de las tortugas nadaron lejos. ¿Cuántas tortugas quedaron en la isla?</p>' +
        '' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 5',
      content: '<p><strong>5. Suma de fracciones homogéneas y heterogéneas:</strong></p>' +
        '<p>Pingo recolectó 2/5 de un balde de caracoles y 1/4 de un balde de cangrejos ermitaños. Si luego combinó los dos tipos de criaturas en un solo balde, ¿cuántas fracciones de un balde lleno tiene en total?</p>' +
        '' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 6',
      content: '<p><strong>6. Resta de fracciones homogéneas y heterogéneas:</strong></p>' +
        '<p>Pingo tenía 3/4 de una botella de agua, pero luego bebió 1/8 de ella. ¿Cuánto agua queda en la botella?</p>' +
        '' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 7',
      content: '<p><strong>7. Suma de fracciones de diferentes objetos:</strong></p>' +
        '<p>Pingo tiene 2/7 de una colección de conchas y 3/10 de una colección de corales. ¿Cuántas fracciones de la colección de conchas y corales tiene en total?</p>' +
        '' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 8',
      content: '<p><strong>8. Resta de fracciones de diferentes objetos:</strong></p>' +
        '<p>Pingo tiene 4/9 de una colección de estrellas de mar y 1/6 de una colección de peces tropicales. ¿Cuántas fracciones de la colección de estrellas de mar y peces tropicales le falta para completar un conjunto?</p>' +
        '' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 9',
      content: '<p><strong>9. Suma de fracciones homogéneas:</strong></p>' +
        '<p>Pingo recolectó 2/5 de un cesto de caracoles y luego 1/5 de otro cesto. ¿Cuántas fracciones del cesto lleno de caracoles tiene en total?</p>' +
        '' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 10',
      content: '<p><strong>10. Resta de fracciones heterogéneas:</strong></p>' +
        '<p>Pingo tenía 3/8 de una colección de conchas marinas y 1/6 de una colección de piedras preciosas. ¿Cuánto más tenía de la colección de conchas marinas en comparación con las piedras preciosas?</p>' +
        '' +
        '<p><strong>Respuesta:</strong></p>'
    },
  ];

  currentIndex: number = 0;
  currentMessage = this.messages[this.currentIndex];
  result: string='';
  exerciseReviewed: boolean = false;
  numeradorExpected: number[] = [1, 3, 17, 5, 13, 5, 41, 5, 3, 5];
  denominadorExpected: number[] = [2, 6, 20, 12, 20, 8, 70, 18, 5, 24];

  calculate() {
    const input1 = parseInt((<HTMLInputElement>document.getElementById('input1')).value);
    const input2 = parseInt((<HTMLInputElement>document.getElementById('input2')).value);

    if (input1 === this.numeradorExpected[this.currentIndex] && input2 === this.denominadorExpected[this.currentIndex]) {
      this.result = 'Correcto';
    } else {
      this.result = 'Incorrecto';
    }

    this.exerciseReviewed = true;
  }

  clearInputs() {
    (<HTMLInputElement>document.getElementById('input1')).value = '';
    (<HTMLInputElement>document.getElementById('input2')).value = '';
    this.result = '';
    this.exerciseReviewed = false;
  }

  previous() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.currentMessage = this.messages[this.currentIndex];
      this.clearInputs();
    }
  }

  next() {
    if (this.exerciseReviewed && this.result === 'Correcto') {
      if (this.currentIndex < this.messages.length - 1) {
        this.currentIndex++;
        this.currentMessage = this.messages[this.currentIndex];
        this.clearInputs();
      } else if (this.currentIndex === this.messages.length - 1) {
        alert('Felicidades pasaste a la siguiente lección!');
      }
    } else {
      alert('Revisa el ejercicio primero o el resultado es incorrecto');
    }
  }
}
