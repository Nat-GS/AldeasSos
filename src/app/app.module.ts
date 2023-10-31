import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule} from '@angular/forms';
import { Nivel5Component } from './components/nivel5/nivel5.component';
import { Nivel4Component } from './components/nivel4/nivel4.component';
import { Nivel3Component } from './components/nivel3/nivel3.component';
import { Nivel6Component } from './components/nivel6/nivel6.component';
import { Potencia1Component } from './components/potencia1/potencia1.component';
import { Potencia2Component } from './components/potencia2/potencia2.component';
import { Potencia3Component } from './components/potencia3/potencia3.component';
import { Nivel2Component } from './components/nivel2/nivel2.component';
import { NavbarComponent } from './navbar/navbar.component';
import { FootbarComponent } from './footbar/footbar.component';
import { Nivel1Component } from './components/nivel1/nivel1.component';
import { MapaCursoQuintoComponent } from './mapa-curso-quinto/mapa-curso-quinto.component';
import { Estadistica1Component } from './components/estadistica1/estadistica1.component';
import { Estadistica2Component } from './components/estadistica2/estadistica2.component';
import { Estadistica3Component } from './components/estadistica3/estadistica3.component';



@NgModule({
  declarations: [
    AppComponent,
    Nivel5Component,
    Nivel4Component,
    Nivel3Component,
    Nivel6Component,
    Potencia1Component,
    Potencia2Component,
    Potencia3Component,
    Nivel2Component,
    NavbarComponent,
    FootbarComponent,
    Nivel1Component,
    MapaCursoQuintoComponent,
    Estadistica1Component,
    Estadistica2Component,
    Estadistica3Component,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
