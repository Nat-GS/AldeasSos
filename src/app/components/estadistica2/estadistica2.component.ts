import { Component } from '@angular/core';

@Component({
  selector: 'app-estadistica2',
  templateUrl: './estadistica2.component.html',
  styleUrls: ['./estadistica2.component.css']
})
export class Estadistica2Component {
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
      options: ['30','45', '50', '80','20'],
      correctAnswer: '50'
    },
    {
      question: '¿Cuál es el equipo con menor apoyo?',
      options: ['BOLÍVAR', 'THE STRONGEST', 'BOCA', 'WILSTERMAN', 'RIVER PLATE','ALWAYS READY'],
      correctAnswer: 'WILSTERMAN'
    },
    {
      question: '¿Cuál es la cantidad de apoyo que tiene ese equipo?',
      options: ['20', '50', '45','30','10'],
      correctAnswer: '20'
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
