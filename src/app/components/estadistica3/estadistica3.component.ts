import { Component } from '@angular/core';

@Component({
  selector: 'app-estadistica3',
  templateUrl: './estadistica3.component.html',
  styleUrls: ['./estadistica3.component.css']
})
export class Estadistica3Component {

  currentQuestionIndex = 0;
  selectedAnswer = '';
  questions = [
    {
      question: '¿Cuál es el equipo con mayor apoyo? ',
      options: ['BOLÍVAR', 'THE STRONGEST', 'BOCA', 'WILSTERMAN', 'RIVER PLATE','ALWAYS READY'],
      correctAnswer: 'BOCA'
    },
    {
      question: '¿Cuál es la cantidad de apoyo que tiene ese equipo?',
      options: ['4', '5', '8','10'],
      correctAnswer: '5'
    },
    {
      question: '¿Cuál es el equipo con menor apoyo?',
      options: ['BOLÍVAR', 'THE STRONGEST', 'BOCA', 'WILSTERMAN', 'RIVER PLATE','ALWAYS READY'],
      correctAnswer: 'WILSTERMAN'
    },
    {
      question: '¿Cuál es la cantidad de apoyo que tiene ese equipo?',
      options: ['2', '5', '4.5','3'],
      correctAnswer: '2'
    }
    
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
