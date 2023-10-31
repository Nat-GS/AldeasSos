import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Nivel2Component } from './nivel2/nivel2.component';
import { Nivel5Component } from './nivel5/nivel5.component';
import { Nivel1Component } from './nivel1/nivel1.component';
import { MapaCursoQuintoComponent } from './mapa-curso-quinto/mapa-curso-quinto.component';

const routes: Routes = [
  { path: 'app-nivel5', component: Nivel5Component },
  { path: 'app-nivel2', component: Nivel2Component },
  { path: 'app-nivel1', component: Nivel1Component },
  { path: 'app-mapa-curso-quinto', component: MapaCursoQuintoComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
