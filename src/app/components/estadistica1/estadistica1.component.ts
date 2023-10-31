import { Component } from '@angular/core';

@Component({
  selector: 'app-estadistica1',
  templateUrl: './estadistica1.component.html',
  styleUrls: ['./estadistica1.component.css']
})
export class Estadistica1Component {
  messages: { title: string; content: string }[] = [
    {
      title: 'Problema 1',
      content: '<p>Pingo está en la isla y se encuentra con una concha con 11 perlas. ¿Son 11 perlas un número primo o compuesto?</p>' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 2',
      content: '<p>Pingo descubre un cofre en la playa que contiene 8 conchas. ¿Es 8 un número primo o compuesto?</p>' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 3',
      content: '<p>Pingo ve una bandada de aves marinas en el cielo, y hay 13 aves en total. ¿Son 13 aves un número primo o compuesto?</p>' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 4',
      content: '<p>Pingo encuentra un grupo de tortugas nadando en el agua, y hay 10 tortugas en total. ¿Es 10 un número primo o compuesto?</p>' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 5',
      content: '<p>Pingo encuentra una almeja con 7 perlas. ¿Son 7 perlas un número primo o compuesto?</p>' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 6',
      content: '<p>Pingo encuentra un cofre enterrado en la arena que contiene 15 conchas. ¿Es 15 un número primo o compuesto?</p>' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 7',
      content: '<p>Pingo se encuentra con un grupo de cangrejos en la playa, y hay 19 cangrejos en total. ¿Son 19 cangrejos un número primo o compuesto?</p>' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 8',
      content: '<p>Pingo encuentra una colección de estrellas de mar en la orilla, y hay 12 estrellas de mar en total. ¿Son 12 estrellas de mar un número primo o compuesto?</p>' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 9',
      content: '<p>Pingo descubre un arco iris en el cielo, y el arco iris tiene 23 colores diferentes. ¿Son 23 colores un número primo o compuesto?</p>' +
        '<p><strong>Respuesta:</strong></p>'
    },
    {
      title: 'Problema 10',
      content: '<p>Pingo encuentra un grupo de peces tropicales en un arrecife, y hay 14 peces en total. ¿Son 14 peces un número primo o compuesto?</p>' +
        '<p><strong>Respuesta:</strong></p>'
    },
  ];

  currentIndex: number = 0;
  currentMessage = this.messages[this.currentIndex];
  result: string = '';
  exerciseReviewed: boolean = false;
  numeradorExpected: number[] = [11, 8, 13, 10, 7, 15, 19, 12, 23, 14];
  resultChoice: string = ''; // Nueva propiedad para almacenar la elección del usuario

  setChoice(choice: string) {
    this.resultChoice = choice;
  }
  
  calculate() {
    const isPrime = this.isPrime(this.getCurrentNumber()); // Utiliza una función para verificar si es primo
    if (this.resultChoice === 'Primo' && isPrime) {
      this.result = 'Correcto';
    } else if (this.resultChoice === 'Compuesto' && !isPrime) {
      this.result = 'Correcto';
    } else {
      this.result = 'Incorrecto';
    }

    this.exerciseReviewed = true;
  }

  clearChoice() {
    this.resultChoice = ''; // Limpiar la elección del usuario
    this.result = '';
    this.exerciseReviewed = false;
  }

  previous() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.currentMessage = this.messages[this.currentIndex];
      this.clearChoice();
    }
  }

  next() {
    if (this.exerciseReviewed && this.result === 'Correcto') {
      if (this.currentIndex < this.messages.length - 1) {
        this.currentIndex++;
        this.currentMessage = this.messages[this.currentIndex];
        this.clearChoice();
      } else if (this.currentIndex === this.messages.length - 1) {
        alert('¡Felicidades, pasaste a la siguiente lección!');
      }
    } else {
      alert('Revisa el ejercicio primero o el resultado es incorrecto');
    }
  }

  getCurrentNumber(): number {
    // Extrae el número actual de las respuestas esperadas
    return this.numeradorExpected[this.currentIndex];
  }

  isPrime(num: number): boolean {
    if (num <= 1) {
      return false;
    }
    for (let i = 2; i < num; i++) {
      if (num % i === 0) {
        return false;
      }
    }
    return true;
  }
}
