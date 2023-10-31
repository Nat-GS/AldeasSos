import { Component } from '@angular/core';

@Component({
  selector: 'app-estadistica1',
  templateUrl: './estadistica1.component.html',
  styleUrls: ['./estadistica1.component.css']
})
export class Estadistica1Component {
  currentQuestionIndex = 0;
  selectedAnswer = '';
  questions = [
    {
      question: '¿Cuántos estudiantes preferen ver las Tv clases?',
      options: ['8', '10', '12'],
      correctAnswer: '10'
    },
    {
      question: '¿Cuántos estudiantes preferen ver dibujos animados?',
      options: ['4', '6', '8'],
      correctAnswer: '6'
    },
    {
      question: '¿Cuántos estudiantes ven dibujos animados y Tv clases?',
      options: ['14', '16', '18'],
      correctAnswer: '16'
    },
    {
      question: '¿Cuál es el programa favorito?',
      options: ['Dibujos Animados', 'TV CLASES', 'Películas'],
      correctAnswer: 'TV CLASES'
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

