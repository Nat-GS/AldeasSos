import { Component } from '@angular/core';

@Component({
  selector: 'app-potencia1',
  templateUrl: './potencia1.component.html',
  styleUrls: ['./potencia1.component.css']
})
export class Potencia1Component {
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
    {
      multiplication: '4 x 4',
      options: ['4<sup>3</sup>', '4<sup>2</sup>', '4<sup>4</sup>'],
      correctAnswer: '4<sup>2</sup>'
    },
    {
      multiplication: '5 x 5 x 5 x 5',
      options: ['5<sup>4</sup>', '5<sup>3</sup>', '5<sup>5</sup>'],
      correctAnswer: '5<sup>4</sup>'
    },
    {
      multiplication: '6 x 6 x 6',
      options: ['6<sup>2</sup>', '6<sup>3</sup>', '6<sup>4</sup>'],
      correctAnswer: '6<sup>3</sup>'
    },
    {
      multiplication: '7 x 7 x 7 x 7 x 7',
      options: ['7<sup>5</sup>', '7<sup>4</sup>', '7<sup>6</sup>'],
      correctAnswer: '7<sup>5</sup>'
    },
    {
      multiplication: '8 x 8',
      options: ['8<sup>3</sup>', '8<sup>2</sup>', '8<sup>4</sup>'],
      correctAnswer: '8<sup>2</sup>'
    },
    {
      multiplication: '9 x 9 x 9',
      options: ['9<sup>4</sup>', '9<sup>2</sup>', '9<sup>3</sup>'],
      correctAnswer: '9<sup>3</sup>'
    },
    {
      multiplication: '10 x 10',
      options: ['10<sup>2</sup>', '10<sup>3</sup>', '10<sup>1</sup>'],
      correctAnswer: '10<sup>2</sup>'
    },
    {
      multiplication: '2 x 2 x 2 x 2 x 2',
      options: ['2<sup>5</sup>', '2<sup>4</sup>', '2<sup>3</sup>'],
      correctAnswer: '2<sup>5</sup>'
    },
    {
      multiplication: '3 x 3 x 3 x 3',
      options: ['3<sup>5</sup>', '3<sup>4</sup>', '3<sup>3</sup>'],
      correctAnswer: '3<sup>4</sup>'
    },
    {
      multiplication: '5 x 5',
      options: ['5<sup>3</sup>', '5<sup>1</sup>', '5<sup>2</sup>'],
      correctAnswer: '5<sup>2</sup>'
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
  currentQuestion2 = 0;
  selectedAnswer2: string = '';


  questions2 = [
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
    {
      question: '¿Cuánto es 4^2?',
      answer: '16',
      options: ['14', '16', '18']
    },
    {
      question: '¿Cuánto es 5^3?',
      answer: '125',
      options: ['120', '125', '130']
    },
    {
      question: '¿Cuánto es 6^2?',
      answer: '36',
      options: ['34', '36', '38']
    },
    {
      question: '¿Cuánto es 7^2?',
      answer: '49',
      options: ['47', '48', '49']
    },
    {
      question: '¿Cuánto es 8^3?',
      answer: '512',
      options: ['500', '510', '512']
    },
    {
      question: '¿Cuánto es 9^2?',
      answer: '81',
      options: ['79', '81', '83']
    },
    {
      question: '¿Cuánto es 10^3?',
      answer: '1000',
      options: ['100', '1000', '10000']
    },
    {
      question: '¿Cuánto es 2^5?',
      answer: '32',
      options: ['30', '32', '34']
    },
    {
      question: '¿Cuánto es 3^4?',
      answer: '81',
      options: ['79', '81', '83']
    },
    {
      question: '¿Cuánto es 11^2?',
      answer: '121',
      options: ['119', '121', '123']
    }

  ];

  checkAnswer2() {
    if (this.selectedAnswer2 === this.questions2[this.currentQuestion2].answer) {
      alert("¡Respuesta correcta! ¡Sigue con el buen trabajo!");
      this.currentQuestion2++;
    } else {
      alert("¡No es correcto! Pero no te desanimes, sigue intentando.");
    }
  }



  step = 1;
  currentImageIndex = 0; // Inicia en 0 para mostrar la primera imagen
  images = [
    '../../assets/images/nivel7/edif.png',
    '../../assets/images/nivel7/pisos.png',
    '../../assets/images/nivel7/jugadores.png',
  ];

  continue() {
    if (this.currentImageIndex < this.images.length - 1) {
      this.currentImageIndex++;
      this.step++; 
    }
  }

  goBack() {
    if (this.currentImageIndex > 0) {
      this.currentImageIndex--;
      this.step--; 
    }
  }
}
