import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Nivel4Component } from './components/nivel4/nivel4.component';
import { Nivel3Component } from './components/nivel3/nivel3.component';
import { Nivel6Component } from './components/nivel6/nivel6.component';

import { Nivel2Component } from './components/nivel2/nivel2.component';
import { Nivel5Component } from './components/nivel5/nivel5.component';
import { Nivel1Component } from './components/nivel1/nivel1.component';
import { MapaCursoQuintoComponent } from './mapa-curso-quinto/mapa-curso-quinto.component';
import { Potencia1Component } from './components/potencia1/potencia1.component';
import { Potencia2Component } from './components/potencia2/potencia2.component';
import { Potencia3Component } from './components/potencia3/potencia3.component';

const routes: Routes = [
  { path: 'app-nivel1', component: Nivel1Component },
  { path: 'app-mapa-curso-quinto', component: MapaCursoQuintoComponent },
  { path: 'app-nivel2', component: Nivel2Component },
  { path: 'app-nivel3', component: Nivel3Component },
  { path: 'app-nivel4', component: Nivel4Component },
  { path: 'app-nivel5', component: Nivel5Component },
  { path: 'app-nivel6', component: Nivel6Component },
  { path: 'potencia1', component: Potencia1Component },
  { path: 'app-mapa-curso-quinto', component: MapaCursoQuintoComponent },
  { path: 'potencia2', component: Potencia2Component },
  { path: 'potencia3', component: Potencia3Component },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
