import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Validators } from '@angular/forms';

@Component({
  selector: 'app-nivel3',
  templateUrl: './nivel3.component.html',
  styleUrls: ['./nivel3.component.css']
})
export class Nivel3Component {
  formulario: FormGroup;
  //values = Array(10).fill(0).map(() => Array(3).fill(0).map(() => Math.round(Math.random() * 10)));
  
  constructor(private formBuilder: FormBuilder) {
    this.formulario = this.formBuilder.group({
      respuesta1: [0, Validators.required],
      respuesta2: [0, Validators.required],
      respuesta3: [0, Validators.required],
      respuesta4: [0, Validators.required],
      respuesta5: [0, Validators.required],
      respuesta6: [0, Validators.required],
      respuesta7: [0, Validators.required],
      respuesta8: [0, Validators.required],
      respuesta9: [0, Validators.required],
      respuesta10: [0, Validators.required],
    })
  }

  ngOnInit(): void {
      
  }

  checkResponse() {
    const formValues = this.formulario.value;
    const todasLasRespuestasCorrectas = Object.values(formValues).every((respuesta: unknown) => (respuesta as number) > 0);
  
    if (todasLasRespuestasCorrectas) {
      // Todas las respuestas son correctas
      alert('Todas las respuestas son correctas');
    } else {
      // Al menos una respuesta es incorrecta
      alert('Algunas respuestas son incorrectas');
    }
  }
}
