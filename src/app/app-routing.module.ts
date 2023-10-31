import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Nivel4Component } from './components/nivel4/nivel4.component';
import { Nivel3Component } from './components/nivel3/nivel3.component';
import { Nivel6Component } from './components/nivel6/nivel6.component';
import { Nivel2Component } from './nivel2/nivel2.component';
import { Nivel5Component } from './components/nivel5/nivel5.component';
import { Nivel1Component } from './nivel1/nivel1.component';

const routes: Routes = [
  { path: 'app-nivel1', component: Nivel1Component },
  { path: 'app-nivel2', component: Nivel2Component },
  { path: 'app-nivel3', component: Nivel3Component },
  { path: 'app-nivel4', component: Nivel4Component },
  { path: 'app-nivel5', component: Nivel5Component },
  { path: 'app-nivel6', component: Nivel6Component },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
