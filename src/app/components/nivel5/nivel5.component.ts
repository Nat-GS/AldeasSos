import { Component } from '@angular/core';

@Component({
  selector: 'app-nivel5',
  templateUrl: './nivel5.component.html',
  styleUrls: ['./nivel5.component.css']
})
export class Nivel5Component {
  resultado1 = '';
  resultado2 = '';
  resultado3 = '';
  resultado4 = '';
  resultado5 = '';
  resultado6 = '';
  resultado7 = '';
  resultado8 = '';
  resultado9 = '';
  resultado10 = '';

  verificarRespuestas() {
    const respuestaSeleccionadae1 = document.querySelector('input[name="respuesta1"]:checked') as HTMLInputElement | null;
    const respuestaSeleccionadae2 = document.querySelector('input[name="respuesta2"]:checked') as HTMLInputElement | null;
    const respuestaSeleccionadae3 = document.querySelector('input[name="respuesta3"]:checked') as HTMLInputElement | null;
    const respuestaSeleccionadae4 = document.querySelector('input[name="respuesta4"]:checked') as HTMLInputElement | null;
    const respuestaSeleccionadae5 = document.querySelector('input[name="respuesta5"]:checked') as HTMLInputElement | null;
    const respuestaSeleccionadae6 = document.querySelector('input[name="respuesta6"]:checked') as HTMLInputElement | null;
    const respuestaSeleccionadae7 = document.querySelector('input[name="respuesta7"]:checked') as HTMLInputElement | null;
    const respuestaSeleccionadae8 = document.querySelector('input[name="respuesta8"]:checked') as HTMLInputElement | null;
    const respuestaSeleccionadae9 = document.querySelector('input[name="respuesta9"]:checked') as HTMLInputElement | null;
    const respuestaSeleccionadae10 = document.querySelector('input[name="respuesta10"]:checked') as HTMLInputElement | null;
    if (respuestaSeleccionadae1) {
      //Ejercicio 1
      const valorRespuestae1 = parseFloat(respuestaSeleccionadae1.value);
      const pNumeroe1 = parseFloat(document.querySelector('p[pnumeroe1="5"]')?.getAttribute('pnumeroe1') as string);
      const sNumeroe1 = parseFloat(document.querySelector('p[snumeroe1="3"]')?.getAttribute('snumeroe1') as string);
      const tNumeroe1 = parseFloat(document.querySelector('p[tnumeroe1="200"]')?.getAttribute('tnumeroe1') as string);
      console.log('pNumeroe1:', pNumeroe1);
      console.log('sNumeroe1:', sNumeroe1);
      console.log('tNumeroe1:', tNumeroe1);
      const resultadoCalculadoe1 = (tNumeroe1 * sNumeroe1) / pNumeroe1;

      if (valorRespuestae1 == resultadoCalculadoe1) {
        this.resultado1 = '¡Correcto!';
      } else {
        this.resultado1 = 'Incorrecto. Inténtalo de nuevo.';
      }
      console.log('resultadoCalculadoe1:', resultadoCalculadoe1);
      console.log('valorRespuestae1:', valorRespuestae1);

    } else {
      this.resultado1 = 'Por favor, selecciona una respuesta.';
    }
    if(respuestaSeleccionadae2){
      //Ejercicio 2
      const valorRespuestae2 = parseFloat(respuestaSeleccionadae2.value);
      const pNumeroe2 = parseFloat(document.querySelector('p[pnumeroe2="4"]')?.getAttribute('pnumeroe2') as string);
      const sNumeroe2 = parseFloat(document.querySelector('p[snumeroe2="1"]')?.getAttribute('snumeroe2') as string);
      const tNumeroe2 = parseFloat(document.querySelector('p[tnumeroe2="12"]')?.getAttribute('tnumeroe2') as string);
      console.log('pNumeroe2:', pNumeroe2);
      console.log('sNumeroe2:', sNumeroe2);
      console.log('tNumeroe2:', tNumeroe2);
      const resultadoCalculadoe2 = (tNumeroe2 * sNumeroe2) / pNumeroe2;
      if (valorRespuestae2 == resultadoCalculadoe2) {
        this.resultado2 = '¡Correcto!';
      } else {
        this.resultado2 = 'Incorrecto. Inténtalo de nuevo.';
      }
    } else {
      this.resultado2 = 'Por favor, selecciona una respuesta.';
    }
    if(respuestaSeleccionadae3){
      //Ejercicio 3
      const valorRespuestae3 = parseFloat(respuestaSeleccionadae3.value);
      const pNumeroe3 = parseFloat(document.querySelector('p[pnumeroe3="1"]')?.getAttribute('pnumeroe3') as string);
      const sNumeroe3 = parseFloat(document.querySelector('p[snumeroe3="0.25"]')?.getAttribute('snumeroe3') as string);
      const tNumeroe3 = parseFloat(document.querySelector('p[tnumeroe3="40"]')?.getAttribute('tnumeroe3') as string);
      console.log('pNumeroe3:', pNumeroe3);
      console.log('sNumeroe3:', sNumeroe3);
      console.log('tNumeroe3:', tNumeroe3);
      const resultadoCalculadoe3 = (tNumeroe3 * sNumeroe3) / pNumeroe3;
      if (valorRespuestae3 == resultadoCalculadoe3) {
        this.resultado3 = '¡Correcto!';
      } else {
        this.resultado3 = 'Incorrecto. Inténtalo de nuevo.';
      }
    } else {
      this.resultado3 = 'Por favor, selecciona una respuesta.';
    }
    if(respuestaSeleccionadae4){
      //Ejercicio 4
      const valorRespuestae4 = parseFloat(respuestaSeleccionadae4.value);
      const pNumeroe4 = parseFloat(document.querySelector('p[pnumeroe4="1"]')?.getAttribute('pnumeroe4') as string);
      const sNumeroe4 = parseFloat(document.querySelector('p[snumeroe4="1.5"]')?.getAttribute('snumeroe4') as string);
      const tNumeroe4 = parseFloat(document.querySelector('p[tnumeroe4="4"]')?.getAttribute('tnumeroe4') as string);
      console.log('pNumeroe4:', pNumeroe4);
      console.log('sNumeroe4:', sNumeroe4);
      console.log('tNumeroe4:', tNumeroe4);
      const resultadoCalculadoe4 = (tNumeroe4 * sNumeroe4) / pNumeroe4;
      if (valorRespuestae4 == resultadoCalculadoe4) {
        this.resultado4 = '¡Correcto!';
      } else {
        this.resultado4 = 'Incorrecto. Inténtalo de nuevo.';
      }
    } else {
      this.resultado4 = 'Por favor, selecciona una respuesta.';
    }
    if(respuestaSeleccionadae5){
      //Ejercicio 5
      const valorRespuestae5 = parseFloat(respuestaSeleccionadae5.value);
      const pNumeroe5 = parseFloat(document.querySelector('p[pnumeroe5="6"]')?.getAttribute('pnumeroe5') as string);
      const sNumeroe5 = parseFloat(document.querySelector('p[snumeroe5="1"]')?.getAttribute('snumeroe5') as string);
      const tNumeroe5 = parseFloat(document.querySelector('p[tnumeroe5="24"]')?.getAttribute('tnumeroe5') as string);
      console.log('pNumeroe5:', pNumeroe5);
      console.log('sNumeroe5:', sNumeroe5);
      console.log('tNumeroe5:', tNumeroe5);
      const resultadoCalculadoe5 = (tNumeroe5 * sNumeroe5) / pNumeroe5;
      if (valorRespuestae5 == resultadoCalculadoe5) {
        this.resultado5 = '¡Correcto!';
      } else {
        this.resultado5 = 'Incorrecto. Inténtalo de nuevo.';
      }
    } else {
      this.resultado5 = 'Por favor, selecciona una respuesta.';
    }
    if(respuestaSeleccionadae6){
      //Ejercicio 6
      const valorRespuestae6 = parseFloat(respuestaSeleccionadae6.value);
      const pNumeroe6 = parseFloat(document.querySelector('p[pnumeroe6="10000"]')?.getAttribute('pnumeroe6') as string);
      const sNumeroe6 = parseFloat(document.querySelector('p[snumeroe6="1"]')?.getAttribute('snumeroe6') as string);
      const tNumeroe6 = parseFloat(document.querySelector('p[tnumeroe6="4000"]')?.getAttribute('tnumeroe6') as string);
      console.log('pNumeroe6:', pNumeroe6);
      console.log('sNumeroe6:', sNumeroe6);
      console.log('tNumeroe6:', tNumeroe6);
      const resultadoCalculadoe6 = (tNumeroe6 * sNumeroe6) / pNumeroe6;
      if (valorRespuestae6 == resultadoCalculadoe6) {
        this.resultado6 = '¡Correcto!';
      } else {
        this.resultado6 = 'Incorrecto. Inténtalo de nuevo.';
      }
    } else {
      this.resultado6 = 'Por favor, selecciona una respuesta.';
    }
    if(respuestaSeleccionadae7){
      //Ejercicio 7
      const valorRespuestae7 = parseFloat(respuestaSeleccionadae7.value);
      const pNumeroe7 = parseFloat(document.querySelector('p[pnumeroe7="1"]')?.getAttribute('pnumeroe7') as string);
      const sNumeroe7 = parseFloat(document.querySelector('p[snumeroe7="24"]')?.getAttribute('snumeroe7') as string);
      const tNumeroe7 = parseFloat(document.querySelector('p[tnumeroe7="0.25"]')?.getAttribute('tnumeroe7') as string);
      console.log('pNumeroe7:', pNumeroe7);
      console.log('sNumeroe7:', sNumeroe7);
      console.log('tNumeroe7:', tNumeroe7);
      const resultadoCalculadoe7 = (tNumeroe7 * sNumeroe7) / pNumeroe7;
      if (valorRespuestae7 == resultadoCalculadoe7) {
        this.resultado7 = '¡Correcto!';
      } else {
        this.resultado7 = 'Incorrecto. Inténtalo de nuevo.';
      }
    } else {
      this.resultado7 = 'Por favor, selecciona una respuesta.';
    }
    if(respuestaSeleccionadae8){
      //Ejercicio 8
      const valorRespuestae8 = parseFloat(respuestaSeleccionadae8.value);
      const pNumeroe8 = parseFloat(document.querySelector('p[pnumeroe8="0.375"]')?.getAttribute('pnumeroe8') as string);
      const sNumeroe8 = parseFloat(document.querySelector('p[snumeroe8="1"]')?.getAttribute('snumeroe8') as string);
      const tNumeroe8 = parseFloat(document.querySelector('p[tnumeroe8="3"]')?.getAttribute('tnumeroe8') as string);
      console.log('pNumeroe8:', pNumeroe8);
      console.log('sNumeroe8:', sNumeroe8);
      console.log('tNumeroe8:', tNumeroe8);
      const resultadoCalculadoe8 = (tNumeroe8 * sNumeroe8) / pNumeroe8;
      if (valorRespuestae8 == resultadoCalculadoe8) {
        this.resultado8 = '¡Correcto!';
      } else {
        this.resultado8 = 'Incorrecto. Inténtalo de nuevo.';
      }
    } else {
      this.resultado8 = 'Por favor, selecciona una respuesta.';
    }
    if(respuestaSeleccionadae9){
      //Ejercicio 9
      const valorRespuestae9 = parseFloat(respuestaSeleccionadae9.value);
      const pNumeroe9 = parseFloat(document.querySelector('p[pnumeroe9="1"]')?.getAttribute('pnumeroe9') as string);
      const sNumeroe9 = parseFloat(document.querySelector('p[snumeroe9="200"]')?.getAttribute('snumeroe9') as string);
      const tNumeroe9 = parseFloat(document.querySelector('p[tnumeroe9="0.4"]')?.getAttribute('tnumeroe9') as string);
      console.log('pNumeroe9:', pNumeroe9);
      console.log('sNumeroe9:', sNumeroe9);
      console.log('tNumeroe9:', tNumeroe9);
      const resultadoCalculadoe9 = (tNumeroe9 * sNumeroe9) / pNumeroe9;
      if (valorRespuestae9 == resultadoCalculadoe9) {
        this.resultado9 = '¡Correcto!';
      } else {
        this.resultado9 = 'Incorrecto. Inténtalo de nuevo.';
      }
    } else {
      this.resultado9 = 'Por favor, selecciona una respuesta.';
    }
    if(respuestaSeleccionadae10){
      //Ejercicio 10
      const valorRespuestae10 = parseFloat(respuestaSeleccionadae10.value);
      const pNumeroe10 = parseFloat(document.querySelector('p[pnumeroe10="1"]')?.getAttribute('pnumeroe10') as string);
      const sNumeroe10 = parseFloat(document.querySelector('p[snumeroe10="600"]')?.getAttribute('snumeroe10') as string);
      const tNumeroe10 = parseFloat(document.querySelector('p[tnumeroe10="0.2"]')?.getAttribute('tnumeroe10') as string);
      console.log('pNumeroe10:', pNumeroe10);
      console.log('sNumeroe10:', sNumeroe10);
      console.log('tNumeroe10:', tNumeroe10);
      const resultadoCalculadoe10 = (tNumeroe10 * sNumeroe10) / pNumeroe10;
      if (valorRespuestae10 == resultadoCalculadoe10) {
        this.resultado10 = '¡Correcto!';
      } else {
        this.resultado10 = 'Incorrecto. Inténtalo de nuevo.';
      }
    } else {
      this.resultado10 = 'Por favor, selecciona una respuesta.';
    }
  }
  pasardenivel(){
    if(this.resultado1 != '' && this.resultado2 != '' && this.resultado3 != '' && this.resultado4 != '' && this.resultado5 != '' && this.resultado6 != '' && this.resultado7 != '' && this.resultado8 != '' && this.resultado9 != '' && this.resultado10 != ''){
      if(this.resultado1 == '¡Correcto!' && this.resultado2 == '¡Correcto!' && this.resultado3 == '¡Correcto!' && this.resultado4 == '¡Correcto!' && this.resultado5 == '¡Correcto!' && this.resultado6 == '¡Correcto!' && this.resultado7 == '¡Correcto!' && this.resultado8 == '¡Correcto!' && this.resultado9 == '¡Correcto!' && this.resultado10 == '¡Correcto!'){
        alert('¡Felicidades, has pasado al nivel 6!');
      } else {
        alert('Aún no has completado este nivel.');
      }
    } else {
      alert('Presiona el boton verificar para verificar tus respuestas');
    }
  }
}
