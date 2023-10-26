import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Nivel4Component } from './components/nivel4/nivel4.component';

const routes: Routes = [
  { path: 'nivel4', component: Nivel4Component }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
