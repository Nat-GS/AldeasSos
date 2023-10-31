import { Component } from '@angular/core';

@Component({
  selector: 'app-potencia3',
  templateUrl: './potencia3.component.html',
  styleUrls: ['./potencia3.component.css']
})
export class Potencia3Component {
  currentQuestion = 0;
  selectedAnswer: string = '';


  questions = [
    {
      question: '¿Cuánto es 2^2?',
      answer: '4',
      options: ['3', '4', '5']
    },
    {
      question: '¿Cuánto es 3^2?',
      answer: '9',
      options: ['7', '8', '9']
    },
    // ... Aqui agregar mas preguntas
  ];

  checkAnswer() {
    if (this.selectedAnswer === this.questions[this.currentQuestion].answer) {
      alert("¡Respuesta correcta! ¡Sigue con el buen trabajo!");
      this.currentQuestion++;
    } else {
      alert("¡No es correcto! Pero no te desanimes, sigue intentando.");
    }
  }

}
