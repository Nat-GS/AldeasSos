// potencia2.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-potencia2',
  templateUrl: './potencia2.component.html',
  styleUrls: ['./potencia2.component.css']
})
export class Potencia2Component {
  currentQuestionIndex = 0;
  selectedAnswer = '';

  questions = [
    {
      multiplication: '2 x 2',
      options: ['2<sup>3</sup>', '2<sup>2</sup>', '2<sup>4</sup>'],
      correctAnswer: '2<sup>2</sup>'
    },
    {
      multiplication: '3 x 3 x 3',
      options: ['3<sup>3</sup>', '3<sup>2</sup>', '3<sup>4</sup>'],
      correctAnswer: '3<sup>3</sup>'
    },
    // ... Puedes seguir añadiendo más preguntas de la misma manera
  ];

  checkAnswer() {
    if (this.selectedAnswer === this.questions[this.currentQuestionIndex].correctAnswer) {
      alert('¡Muy bien! Has respondido correctamente. Sigue adelante.');
      this.currentQuestionIndex++;
      if (this.currentQuestionIndex === this.questions.length) {
        alert('¡Felicidades! Has completado todos los ejercicios.');
      }
    } else {
      alert('Respuesta incorrecta. ¡No te rindas! Inténtalo de nuevo.');
    }
    this.selectedAnswer = '';
  }
}
